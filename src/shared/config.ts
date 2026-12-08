import { config } from 'dotenv';
import { z } from 'zod';
import type ms from 'ms';

// 1. Nạp file .env vào process.env
config({ path: '.env' });

// 2. Khai báo "hình dạng" các biến môi trường mà app cần
const configSchema = z.object({
  // process.env luôn là string, nên dùng coerce để ép sang number
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.string().min(1),
  ACCESS_TOKEN_SECRET: z.string().min(32),
  ACCESS_TOKEN_EXPIRES_IN: z
    .string()
    .regex(/^\d+[smhd]$/)
    .transform((v) => v as ms.StringValue),
  REFRESH_TOKEN_SECRET: z.string().min(32),
  REFRESH_TOKEN_EXPIRES_IN: z
    .string()
    .regex(/^\d+[smhd]$/)
    .transform((v) => v as ms.StringValue),
  ADMIN_NAME: z.string().min(1),
  ADMIN_EMAIL: z.email(),
  ADMIN_PASSWORD: z.string().min(8),
  ADMIN_PHONE_NUMBER: z.string().min(10),
});

// 3. Kiểm tra. Thiếu hoặc sai thì báo lỗi rõ ràng rồi dừng app ngay
const parsed = configSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Biến môi trường trong file .env không hợp lệ:');
  console.error(z.prettifyError(parsed.error));
  process.exit(1);
}

// 4. Export object đã được validate và có type đầy đủ
const envConfig = parsed.data;

export default envConfig;
