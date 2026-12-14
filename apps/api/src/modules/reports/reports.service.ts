import { Injectable, NotImplementedException } from "@nestjs/common";

@Injectable()
export class ReportsService {
  daySummary(_outletId?: string, _date?: string) {
    // TODO: orders/items/takings by payment mode/HH discount/cancellations (R27); closed day immutable (R28).
    throw new NotImplementedException("not_implemented");
  }
}
