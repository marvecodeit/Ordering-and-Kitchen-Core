import { Injectable, NotImplementedException } from "@nestjs/common";

@Injectable()
export class AuthService {
  login() {
    // TODO: verify credentials, enforce active user (R4), issue JWT with company/outlet/role.
    throw new NotImplementedException("not_implemented");
  }
}
