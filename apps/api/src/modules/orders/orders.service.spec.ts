import { ConflictException, NotFoundException, UnprocessableEntityException } from "@nestjs/common";
import { OrderSource } from "@prisma/client";
import { PrismaService } from "../../prisma/prisma.service";
import { OrdersService } from "./orders.service";

/**
 * Service tests against a small in-memory stand-in for Prisma, so they run in CI
 * without a database. They cover the three "done when" checks of the task.
 */

const outlets = [{ id: "o-ban", companyId: "kc", code: "BAN", isActive: true }];

const milk = {
  id: "g-milk",
  name: "Milk",
  options: [
    { id: "c-regular", name: "Regular milk", priceDeltaPaise: 0 },
    { id: "c-oat", name: "Oat milk", priceDeltaPaise: 6000 },
  ],
};

const items = [
  {
    id: "i-latte",
    companyId: "kc",
    code: "KC201",
    name: "Latte",
    station: "BAR",
    isActive: true,
    sizes: [{ id: "s-latte-l", name: "Large", prices: [{ outletId: "o-ban", amountPaise: 26000 }] }],
    choiceGroups: [{ choiceGroup: milk }],
  },
  {
    id: "i-croissant",
    companyId: "kc",
    code: "KC301",
    name: "Croissant",
    station: "KITCHEN",
    isActive: true,
    sizes: [{ id: "s-croissant", name: "Regular", prices: [{ outletId: "o-ban", amountPaise: 15000 }] }],
    choiceGroups: [],
  },
];

function fakePrisma() {
  const orders = new Map<string, any>();
  let seq = 0;

  const withLines = (o: any) => ({
    ...o,
    lines: o.lines.map((l: any) => {
      const item = items.find((i) => i.id === l.itemId)!;
      return {
        ...l,
        item: { code: item.code, name: item.name },
        itemSize: { name: item.sizes.find((s) => s.id === l.itemSizeId)!.name },
      };
    }),
  });

  return {
    outlet: {
      findFirst: async ({ where }: any) =>
        outlets.find((o) => o.id === where.id && (!where.companyId || o.companyId === where.companyId)) ?? null,
    },
    item: {
      findMany: async ({ where }: any) =>
        items.filter((i) => where.id.in.includes(i.id) && i.companyId === where.companyId),
    },
    order: {
      create: async ({ data }: any) => {
        const id = `ord-${++seq}`;
        const lines = data.lines.create.map((l: any, i: number) => ({
          ...l,
          id: `${id}-l${i}`,
          choices: l.choices.create,
        }));
        const order = { ...data, id, lines, createdAt: new Date() };
        orders.set(id, order);
        return withLines(order);
      },
      findFirst: async ({ where }: any) => {
        const o = orders.get(where.id);
        if (!o || (where.companyId && o.companyId !== where.companyId)) return null;
        return withLines(o);
      },
      updateMany: async ({ where, data }: any) => {
        const o = orders.get(where.id);
        if (!o || o.status !== where.status) return { count: 0 };
        Object.assign(o, data);
        return { count: 1 };
      },
    },
  };
}

let service: OrdersService;

beforeEach(() => {
  service = new OrdersService(fakePrisma() as unknown as PrismaService);
});

const twoItems = (extra: object = {}) => [
  { itemId: "i-latte", itemSizeId: "s-latte-l", choiceOptionIds: ["c-oat"], ...extra },
  { itemId: "i-croissant", itemSizeId: "s-croissant", ...extra },
];

describe("creating orders from each source (done when #1)", () => {
  it.each([
    ["COUNTER", { paymentMode: "CASH" }, "PLACED"],
    ["CAPTAIN", { tableNumber: "4", paymentMode: "CARD" }, "PLACED"],
    ["TABLE_QR", { tableNumber: "12" }, "AWAITING_PAYMENT"],
    ["ORDER_DESK", {}, "AWAITING_PAYMENT"],
  ] as [OrderSource, object, string][])("saves a %s order with its source", async (source, extra, status) => {
    const order = await service.create({ outletId: "o-ban", source, guestName: "Rahul", lines: twoItems(), ...extra });
    expect(order.source).toBe(source);
    expect(order.status).toBe(status);
  });

  it("needs a table number for a table-QR order", async () => {
    await expect(
      service.create({ outletId: "o-ban", source: "TABLE_QR", guestName: "A", lines: twoItems() }),
    ).rejects.toThrow(UnprocessableEntityException);
  });
});

describe("server-side totals (done when #2)", () => {
  // Latte large 260 + oat 60 = 320; croissant 150; subtotal 470; GST 5% = 23.50; total 493.50
  const expected = { subtotalPaise: 47000, gstPaise: 2350, totalPaise: 49350, total: "493.50" };

  it("works out the total from database prices", async () => {
    const order = await service.create({ outletId: "o-ban", source: "COUNTER", paymentMode: "CASH", guestName: "A", lines: twoItems() });
    expect(order).toMatchObject(expected);
  });

  it("gives the same total when the client sends changed prices", async () => {
    const order = await service.create({
      outletId: "o-ban",
      source: "COUNTER",
      paymentMode: "CASH",
      guestName: "A",
      total: 1,
      totalPaise: 100,
      lines: twoItems({ price: 1, unitPricePaise: 100 }),
    });
    expect(order).toMatchObject(expected);
  });

  it("multiplies by quantity", async () => {
    const order = await service.create({
      outletId: "o-ban",
      source: "COUNTER",
      paymentMode: "UPI",
      guestName: "A",
      lines: [{ itemId: "i-latte", itemSizeId: "s-latte-l", choiceOptionIds: ["c-oat"], quantity: 3 }],
    });
    expect(order.subtotalPaise).toBe(3 * 32000);
  });

  it("refuses a choice that does not belong to the item", async () => {
    await expect(
      service.create({
        outletId: "o-ban",
        source: "COUNTER",
        paymentMode: "CASH",
        guestName: "A",
        lines: [{ itemId: "i-croissant", itemSizeId: "s-croissant", choiceOptionIds: ["c-oat"] }],
      }),
    ).rejects.toThrow(/does not belong/);
  });
});

describe("status changes (done when #3)", () => {
  const newCounterOrder = () =>
    service.create({ outletId: "o-ban", source: "COUNTER", paymentMode: "CASH", guestName: "A", lines: twoItems() });

  it("moves through the legal path", async () => {
    const { id } = await newCounterOrder();
    for (const status of ["IN_PREP", "READY", "COMPLETED"] as const) {
      expect((await service.updateStatus(id, { status })).status).toBe(status);
    }
  });

  it("refuses an illegal change and leaves the status unchanged", async () => {
    const { id } = await newCounterOrder();
    await expect(service.updateStatus(id, { status: "COMPLETED" })).rejects.toThrow(ConflictException);
    expect((await service.findOne(id)).status).toBe("PLACED");
  });

  it("records payment for an unpaid order", async () => {
    const { id } = await service.create({ outletId: "o-ban", source: "ORDER_DESK", guestName: "A", lines: twoItems() });
    await expect(service.updateStatus(id, { status: "PLACED" })).rejects.toThrow(/paymentMode/);
    const paid = await service.updateStatus(id, { status: "PLACED", paymentMode: "CARD" });
    expect(paid.status).toBe("PLACED");
    expect(paid.paymentMode).toBe("CARD");
  });

  it("returns not found for another company's order (A.2)", async () => {
    const { id } = await newCounterOrder();
    await expect(service.findOne(id, { companyId: "other" })).rejects.toThrow(NotFoundException);
    await expect(service.updateStatus(id, { status: "IN_PREP" }, { companyId: "other" })).rejects.toThrow(NotFoundException);
  });
});
