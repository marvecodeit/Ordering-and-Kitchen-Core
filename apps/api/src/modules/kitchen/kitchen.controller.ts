import { Controller, Get, Param, Post, Query } from "@nestjs/common";
import { KitchenService } from "./kitchen.service";

@Controller("kitchen")
export class KitchenController {
  constructor(private readonly kitchenService: KitchenService) {}

  // GET /api/v1/kitchen/tickets?station=
  @Get("tickets")
  listTickets(@Query("station") station?: string) {
    return this.kitchenService.listTickets(station);
  }

  // POST /api/v1/kitchen/tickets/:id/ready
  @Post("tickets/:id/ready")
  markReady(@Param("id") id: string) {
    return this.kitchenService.markReady(id);
  }
}
