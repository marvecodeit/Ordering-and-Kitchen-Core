import { Injectable, NotImplementedException } from "@nestjs/common";

@Injectable()
export class MenuService {
  getOutletMenu(_outletId: string) {
    // TODO: tenant-scope (A.2), return only on-sale items at this outlet now (R9,R10,R25,R26), include timed pricing.
    throw new NotImplementedException("not_implemented");
  }
}
