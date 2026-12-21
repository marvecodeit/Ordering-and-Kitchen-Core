import { Injectable, UnauthorizedException } from "@nestjs/common";
import { UsersService } from "../../users/users.service";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { LoginDto } from "./dto/login.dto";
import * as argon2 from "argon2";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  // TODO: verify credentials, enforce active user (R4), issue JWT with company/outlet/role.
  async validateUser(email: string, passwordhash: string, companyId: string) {
    const user = await this.usersService.findByEmail(email, companyId);
    if (!user || !(await argon2.verify(user.passwordHash, passwordhash))) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const { passwordHash, ...result } = user;
    return result;
  }

  async login(dto: LoginDto) {
    const user = await this.validateUser(dto.email, dto.passwordhash, dto.companyId);
    return this.jwtService.signAsync(
      {
        sub: user.id,
        email: user.email,
        companyId: user.companyId,
        role: user.role,
      },
      {
        secret: this.configService.get<string>("JWT_SECRET"),
        expiresIn: this.configService.get<string>("JWT_EXPIRES_IN"),
      },
    );
  }
}
