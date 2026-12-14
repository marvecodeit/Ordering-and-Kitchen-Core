import { Injectable, NotImplementedException } from "@nestjs/common";

@Injectable()
export class ImportsService {
  importMenu() {
    // TODO: accept KC_ITEMS_MODIFIERS_10DEC.xlsx, enqueue BullMQ job (R29),
    // produce row-by-row report (R30), idempotent reload (R31).
    throw new NotImplementedException("not_implemented");
  }
}
