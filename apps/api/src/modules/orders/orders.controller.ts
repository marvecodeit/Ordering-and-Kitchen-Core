import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { OrdersService } from "./orders.service";

@Controller("orders")
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // POST /api/v1/orders
  @Post()
  create(@Body() body: unknown) {
    return this.ordersService.create(body);
  }

  // GET /api/v1/orders/:id
  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.ordersService.findOne(id);
  }

  // POST /api/v1/orders/:id/status
  @Post(":id/status")
  updateStatus(@Param("id") id: string, @Body() body: unknown) {
    return this.ordersService.updateStatus(id, body);
  }
}
