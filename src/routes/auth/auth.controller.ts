import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Headers,
  Ip,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  LoginBodySchema,
  type LoginBodyType,
  RegisterBodySchema,
  type RegisterBodyType,
} from './auth.model';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body({ schema: RegisterBodySchema }) body: RegisterBodyType) {
    return this.authService.register(body);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK) // Post mac dinh tra 201, danh nhap khong tao tai nguyen
  login(
    @Body({ schema: LoginBodySchema }) body: LoginBodyType,
    @Headers('user-agent') userAgent: string | undefined,
    @Ip() ip: string,
  ) {
    return this.authService.login(body, {
      userAgent: userAgent ?? 'unknown',
      ip,
    });
  }
}
