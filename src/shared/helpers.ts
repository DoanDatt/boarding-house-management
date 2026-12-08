import { Prisma } from '../generated/prisma/client';

// Mã lỗi Prisma: https://www.prisma.io/docs/orm/reference/error-reference
// P2002: vi phạm ràng buộc unique (vd: email đã tồn tại)
export function isUniqueConstraintPrismaError(
  error: unknown,
): error is Prisma.PrismaClientKnownRequestError {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  );
}

// P2025: không tìm thấy bản ghi cần update/delete
export function isNotFoundPrismaError(
  error: unknown,
): error is Prisma.PrismaClientKnownRequestError {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2025'
  );
}

// P2003: vi phạm khóa ngoại (vd: roleId không tồn tại)
export function isForeignKeyConstraintPrismaError(
  error: unknown,
): error is Prisma.PrismaClientKnownRequestError {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2003'
  );
}
