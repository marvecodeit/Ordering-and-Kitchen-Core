import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateOrderDto, CreateOrderLineDto } from "./dto/create-order.dto";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto";
import { canTransition } from "./domain/order-status";
import { totalOrder, unitPrice } from "./domain/pricing";

/** The signed-in user, once the auth guard sets `req.user` (A.2). */
export interface Actor {
  companyId?: string;
}

const ORDER_INCLUDE = {
  lines: {
    include: {
      item: { select: { code: true, name: true } },
      itemSize: { select: { name: true } },
      choices: true,
    },
  },
} satisfies Prisma.OrderInclude;

type OrderWithLines = Prisma.OrderGetPayload<{ include: typeof ORDER_INCLUDE }>;

interface ResolvedLine {
  itemId: string;
  itemSizeId: string;
  station: Prisma.OrderLineCreateWithoutOrderInput["station"];
  quantity: number;
  sizePricePaise: number;
  choiceDeltasPaise: number[];
  options: { id: string; name: string; priceDeltaPaise: number }[];
}

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateOrderDto, actor?: Actor) {
    const outlet = await this.prisma.outlet.findFirst({
      where: { id: dto.outletId, isActive: true, ...this.tenant(actor) },
    });
    if (!outlet) throw new NotFoundException("Outlet not found");

    if (dto.source === "TABLE_QR") {
      if (!dto.tableNumber?.trim()) {
        throw new UnprocessableEntityException("tableNumber is required for a table-QR order");
      }
      if (dto.paymentMode) {
        // D10: the guest pays at the counter or to a server; staff record it via /status.
        throw new UnprocessableEntityException("A table-QR order is paid at the counter, not on the phone");
      }
    }

    // Prices come only from the database; any price the client sent is ignored (R14).
    const lines = await this.resolveLines(dto.lines, outlet.id, outlet.companyId);
    const totals = totalOrder(lines);
    const guestName = dto.guestName.trim();
    const paid = Boolean(dto.paymentMode);

    const order = await this.prisma.order.create({
      data: {
        companyId: outlet.companyId,
        outletId: outlet.id,
        source: dto.source,
        status: paid ? "PLACED" : "AWAITING_PAYMENT",
        guestName,
        tableNumber: dto.tableNumber?.trim() || null,
        paymentMode: dto.paymentMode ?? null,
        paidAt: paid ? new Date() : null,
        ...totals,
        lines: {
          create: lines.map((l) => ({
            itemId: l.itemId,
            itemSizeId: l.itemSizeId,
            station: l.station,
            quantity: l.quantity,
            unitPricePaise: unitPrice(l),
            guestName,
            choices: {
              create: l.options.map((o) => ({
                choiceOptionId: o.id,
                nameSnapshot: o.name,
                priceDeltaPaiseSnapshot: o.priceDeltaPaise,
              })),
            },
          })),
        },
      },
      include: ORDER_INCLUDE,
    });
    return this.present(order);
  }

  async findOne(id: string, actor?: Actor) {
    const order = await this.prisma.order.findFirst({
      where: { id, ...this.tenant(actor) },
      include: ORDER_INCLUDE,
    });
    // A.2: another company's order is "not found".
    if (!order) throw new NotFoundException("Order not found");
    return this.present(order);
  }

  async updateStatus(id: string, dto: UpdateOrderStatusDto, actor?: Actor) {
    const order = await this.prisma.order.findFirst({ where: { id, ...this.tenant(actor) } });
    if (!order) throw new NotFoundException("Order not found");

    const from = order.status;
    const to = dto.status;
    if (!canTransition(from, to)) {
      throw new ConflictException(`Illegal status change from ${from} to ${to}`);
    }

    const data: Prisma.OrderUpdateManyMutationInput = { status: to };
    if (from === "AWAITING_PAYMENT" && to === "PLACED") {
      if (!dto.paymentMode) {
        throw new BadRequestException("paymentMode is required to record payment");
      }
      data.paymentMode = dto.paymentMode;
      data.paidAt = new Date();
    }

    // Only update if the status is still what we checked, so two requests at the
    // same moment cannot both move the order.
    const moved = await this.prisma.order.updateMany({ where: { id: order.id, status: from }, data });
    if (moved.count !== 1) {
      throw new ConflictException("Order status changed meanwhile; reload and try again");
    }
    return this.findOne(order.id, actor);
  }

  // ---------------------------------------------------------------------------

  private tenant(actor?: Actor): { companyId?: string } {
    return actor?.companyId ? { companyId: actor.companyId } : {};
  }

  /** Looks up each line's price at this outlet and checks its choices belong to the item. */
  private async resolveLines(
    lines: CreateOrderLineDto[],
    outletId: string,
    companyId: string,
  ): Promise<ResolvedLine[]> {
    const items = await this.prisma.item.findMany({
      where: { id: { in: [...new Set(lines.map((l) => l.itemId))] }, companyId },
      include: {
        sizes: { include: { prices: { where: { outletId } } } },
        choiceGroups: { include: { choiceGroup: { include: { options: true } } } },
      },
    });
    const itemsById = new Map(items.map((i) => [i.id, i]));

    return lines.map((line, index) => {
      const fail = (msg: string): never => {
        throw new UnprocessableEntityException(`lines[${index}]: ${msg}`);
      };

      const item = itemsById.get(line.itemId) ?? fail("item not found");
      if (!item.isActive) fail(`${item.name} is no longer sold`);

      const size = item.sizes.find((s) => s.id === line.itemSizeId) ?? fail(`size does not belong to ${item.name}`);
      const price = size.prices[0] ?? fail(`${item.name} (${size.name}) is not sold at this cafe`);

      const allowed = new Map(
        item.choiceGroups.flatMap(({ choiceGroup }) => choiceGroup.options.map((o) => [o.id, o] as const)),
      );
      const options = [...new Set(line.choiceOptionIds ?? [])].map((id) => {
        const option = allowed.get(id) ?? fail(`a choice does not belong to ${item.name}`);
        return { id: option.id, name: option.name, priceDeltaPaise: option.priceDeltaPaise };
      });

      return {
        itemId: item.id,
        itemSizeId: size.id,
        station: item.station,
        quantity: line.quantity ?? 1,
        sizePricePaise: price.amountPaise,
        choiceDeltasPaise: options.map((o) => o.priceDeltaPaise),
        options,
      };
    });
  }

  private present(order: OrderWithLines) {
    return {
      id: order.id,
      outletId: order.outletId,
      source: order.source,
      status: order.status,
      guestName: order.guestName,
      tableNumber: order.tableNumber,
      paymentMode: order.paymentMode,
      paidAt: order.paidAt,
      createdAt: order.createdAt,
      subtotalPaise: order.subtotalPaise,
      gstPaise: order.gstPaise,
      totalPaise: order.totalPaise,
      total: (order.totalPaise / 100).toFixed(2), // rupees, for display
      lines: order.lines.map((l) => ({
        id: l.id,
        itemCode: l.item.code,
        itemName: l.item.name,
        size: l.itemSize.name,
        station: l.station,
        quantity: l.quantity,
        unitPricePaise: l.unitPricePaise,
        choices: l.choices.map((c) => ({ name: c.nameSnapshot, priceDeltaPaise: c.priceDeltaPaiseSnapshot })),
      })),
    };
  }
}
