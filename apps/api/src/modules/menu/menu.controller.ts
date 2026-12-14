import { Controller, Get, Param } from "@nestjs/common";
import { MenuService } from "./menu.service";

@Controller("outlets")
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  // GET /api/v1/outlets/:id/menu
  @Get(":id/menu")
  getOutletMenu(@Param("id") outletId: string) {
    return this.menuService.getOutletMenu(outletId);
  }
}
