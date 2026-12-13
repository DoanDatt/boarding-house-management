import { PrismaService } from '../../shared/services/prisma.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  findRoleByName(name: string) {
    return this.prisma.role.findFirst({ where: { name, deletedAt: null } });
  }

  createUser(data: {
    email: string;
    name: string;
    password: string;
    phoneNumber: string;
    roleId: number;
  }) {
    return this.prisma.user.create({
      data,
      omit: { password: true, totpSecret: true }, //  khong bao gio tra mat khau ra ngoai
    });
  }

  findUserByEmail(email: string) {
    return this.prisma.user.findFirst({
      where: { email, deletedAt: null },
      include: { role: true }, // can role.name de dua vao access token
    });
  }

  // tao device  va refreshToken trong 1 cau lenh
  // prisma tu boc trong reansaction, loi giua chung thi khong luu gi ca
  createDeviceWithRefreshToken(data: {
    userId: number;
    userAgent: string;
    ip: string;
    refreshTokenHash: string;
    expiresAt: Date;
  }) {
    return this.prisma.device.create({
      data: {
        userId: data.userId,
        userAgent: data.userAgent,
        ip: data.ip,
        refreshTokens: {
          create: {
            token: data.refreshTokenHash,
            userId: data.userId,
            expiresAt: data.expiresAt,
          },
        },
      },
    });
  }
}
