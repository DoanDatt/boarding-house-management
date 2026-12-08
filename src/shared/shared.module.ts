import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { HashingService } from './services/hashing.service';
import { PrismaService } from './services/prisma.service';
import { TokenService } from './services/token.service';

const sharedServices = [PrismaService, HashingService, TokenService];

// @Global: các module khác dùng các service này mà không cần import SharedModule lại
@Global()
@Module({
  // JwtModule không cấu hình chung: mỗi lần ký/verify TokenService tự truyền secret
  imports: [JwtModule],
  providers: sharedServices,
  // Phải export thì module khác mới inject được
  exports: sharedServices,
})
export class SharedModule {}
