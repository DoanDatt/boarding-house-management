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
}
