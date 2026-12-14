import { Controller, Get, Query } from "@nestjs/common";
import { ReportsService } from "./reports.service";

@Controller("reports")
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  // GET /api/v1/reports/day?outletId=&date=
  @Get("day")
  daySummary(
    @Query("outletId") outletId?: string,
    @Query("date") date?: string,
  ) {
    return this.reportsService.daySummary(outletId, date);
  }
}
