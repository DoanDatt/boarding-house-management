import { Injectable } from '@nestjs/common';
import { AuthRepository } from './auth.repo';
import { HashingService } from '../../shared/services/hashing.service';
import { LoginBodyType, RegisterBodyType } from './auth.model';
import { RoleName } from '../../shared/constants/role.constant';
import {
  EmailAlreadyExistsException,
  InvalidCredentialsException,
  RoleNotSeededException,
  UserBlockedException,
} from './auth.error';
import { isUniqueConstraintPrismaError } from '../../shared/helpers';
import { TokenService } from '../../shared/services/token.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly hashingService: HashingService,
    private readonly tokenService: TokenService,
  ) {}

  async register(body: RegisterBodyType) {
    // Nguoi tu dang  ky luon la chu tro (tenant do chu tro tao khi lam hop dong)
    const ownerRole = await this.authRepository.findRoleByName(RoleName.Owner);
    if (!ownerRole) throw RoleNotSeededException;

    const hashedPassword = await this.hashingService.hash(body.password);

    try {
      return await this.authRepository.createUser({
        email: body.email,
        name: body.name,
        phoneNumber: body.phoneNumber,
        password: hashedPassword,
        roleId: ownerRole.id,
      });
    } catch (error) {
      if (isUniqueConstraintPrismaError(error))
        throw EmailAlreadyExistsException;
      throw error;
    }
  }

  async login(body: LoginBodyType, meta: { userAgent: string; ip: string }) {
    // 1. Sai email hay sai mật khẩu đều trả CÙNG một lỗi:
    //    không cho kẻ xấu dò xem email nào đã đăng ký

    const user = await this.authRepository.findUserByEmail(body.email);
    if (!user) throw InvalidCredentialsException;
    const isPasswordCorrect = await this.hashingService.compare(
      body.password,
      user.password,
    );
    if (!isPasswordCorrect) throw InvalidCredentialsException;
    // 2. Kiểm tra bị khóa SAU khi đúng mật khẩu:
    //    người không biết mật khẩu thì không biết được tài khoản có bị khóa không
    if (user.status === 'BLOCKED') throw UserBlockedException;

    // 3. Ký refresh token, đọc lại thời điểm hết hạn để lưu vào DB
    const refreshToken = await this.tokenService.signRefreshToken({
      userId: user.id,
    });
    const { exp } = await this.tokenService.verifyRefreshToken(refreshToken);

    // 4. Tạo Device và lưu BẢN BĂM refresh token (không lưu token gốc)
    const device = await this.authRepository.createDeviceWithRefreshToken({
      userId: user.id,
      userAgent: meta.userAgent,
      ip: meta.ip,
      refreshTokenHash: this.tokenService.hashRefreshToken(refreshToken),
      expiresAt: new Date(exp * 1000),
    });

    // 5. Access token cần deviceId nên ký sau khi đã có Device
    const accessToken = await this.tokenService.signAccessToken({
      userId: user.id,
      deviceId: device.id,
      roleId: user.roleId,
      roleName: user.role.name,
    });
    return { accessToken, refreshToken };
  }
}
