import { Injectable } from '@nestjs/common';
import { compare, hash } from 'bcrypt';

// Số vòng băm: 2^10 lần. Đủ chậm để chống dò mật khẩu, đủ nhanh cho người dùng thật
const SALT_ROUNDS = 10;

// Bọc bcrypt lại một chỗ: muốn đổi thuật toán (vd: argon2) chỉ sửa file này
@Injectable()
export class HashingService {
  hash(value: string): Promise<string> {
    return hash(value, SALT_ROUNDS);
  }

  compare(value: string, hashedValue: string): Promise<boolean> {
    return compare(value, hashedValue);
  }
}
