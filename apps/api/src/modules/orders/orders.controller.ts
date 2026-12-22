import { Body, Controller, Get, HttpCode, Param, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { CreateOrderDto } from "./dto/create-order.dto";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto";
import { Actor, OrdersService } from "./orders.service";

/** `req.user` is set by the JWT guard once auth lands; until then it is undefined. */
const actorOf = (req: Request) => (req as Request & { user?: Actor }).user;

@Controller("orders")
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // POST /api/v1/orders
  @Post()
  create(@Body() body: CreateOrderDto, @Req() req: Request) {
    return this.ordersService.create(body, actorOf(req));
  }

  // GET /api/v1/orders/:id
  @Get(":id")
  findOne(@Param("id") id: string, @Req() req: Request) {
    return this.ordersService.findOne(id, actorOf(req));
  }

  // POST /api/v1/orders/:id/status
  @Post(":id/status")
  @HttpCode(200)
  updateStatus(@Param("id") id: string, @Body() body: UpdateOrderStatusDto, @Req() req: Request) {
    return this.ordersService.updateStatus(id, body, actorOf(req));
  }
}
