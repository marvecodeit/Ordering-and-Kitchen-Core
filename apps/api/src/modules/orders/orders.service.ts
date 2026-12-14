import { Injectable, NotImplementedException } from "@nestjs/common";

@Injectable()
export class OrdersService {
  create(_body: unknown) {
    // TODO: validate choices (R7), compute totals on server (R14), freeze price at payment (R13),
    // apply happy hour rule (R12), enforce sold-out (R26), one line per drink card (rule 4).
    throw new NotImplementedException("not_implemented");
  }

  findOne(_id: string) {
    // TODO: tenant-scope lookup; return 404 for other-company records (A.2).
    throw new NotImplementedException("not_implemented");
  }

  updateStatus(_id: string, _body: unknown) {
    // TODO: enforce legal transitions; manager+reason for cancellation after start (R18).
    throw new NotImplementedException("not_implemented");
  }
}
