import { Global, Module } from '@nestjs/common';
import { PrismaService } from './services/prisma.service';

// @Global: các module khác dùng PrismaService mà không cần import SharedModule lại
@Global()
@Module({
  providers: [PrismaService],
  // Phải export thì module khác mới inject được PrismaService
  exports: [PrismaService],
})
export class SharedModule {}
