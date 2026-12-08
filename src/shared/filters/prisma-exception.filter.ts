import {
  ArgumentsHost,
  Catch,
  ConflictException,
  HttpException,
  Logger,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Prisma } from '../../generated/prisma/client';
import {
  isForeignKeyConstraintPrismaError,
  isNotFoundPrismaError,
  isUniqueConstraintPrismaError,
} from '../helpers';

// Lưới an toàn: service nên tự bắt lỗi Prisma và ném exception có nghĩa.
// Lỗi nào lọt qua sẽ được đổi sang mã HTTP hợp lý thay vì 500.
@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter extends BaseExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  catch(error: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    let mapped: HttpException | undefined;

    if (isUniqueConstraintPrismaError(error)) {
      mapped = new ConflictException('Error.RecordAlreadyExists');
    } else if (isNotFoundPrismaError(error)) {
      mapped = new NotFoundException('Error.RecordNotFound');
    } else if (isForeignKeyConstraintPrismaError(error)) {
      mapped = new UnprocessableEntityException('Error.InvalidReference');
    }

    if (!mapped) {
      // Lỗi Prisma khác: ghi log, để BaseExceptionFilter trả 500
      this.logger.error(`Prisma error ${error.code}`, error.stack);
      return super.catch(error, host);
    }

    return super.catch(mapped, host);
  }
}
