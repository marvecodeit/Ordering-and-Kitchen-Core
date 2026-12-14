import { Injectable, NotImplementedException } from "@nestjs/common";

@Injectable()
export class KitchenService {
  listTickets(_station?: string) {
    // TODO: filter by station (BAR/KITCHEN), order by paid time (R19), tenant-scope.
    throw new NotImplementedException("not_implemented");
  }

  markReady(_id: string) {
    // TODO: mark ready (R21), emit pickup update, same-name disambiguation (R22).
    throw new NotImplementedException("not_implemented");
  }
}
