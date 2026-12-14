import { Controller, Post } from "@nestjs/common";
import { ImportsService } from "./imports.service";

@Controller("imports")
export class ImportsController {
  constructor(private readonly importsService: ImportsService) {}

  // POST /api/v1/imports/menu
  @Post("menu")
  importMenu() {
    return this.importsService.importMenu();
  }
}
