import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // POST /api/v1/auth/login
  @Post("login")
  async login(@Body() dto: LoginDto) {
    const accessToken = await this.authService.login(dto);
    return { accessToken };
  }
}
