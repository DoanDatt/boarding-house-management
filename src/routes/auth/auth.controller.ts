import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterBodySchema, type RegisterBodyType } from './auth.model';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body({ schema: RegisterBodySchema }) body: RegisterBodyType) {
    return this.authService.register(body);
  }
}
