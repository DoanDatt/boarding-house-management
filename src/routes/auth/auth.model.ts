import z from 'zod';

export const RegisterBodySchema = z
  .object({
    email: z.email(),
    name: z.string().trim().min(1).max(500),
    phoneNumber: z
      .string()
      .regex(/^0\d{9}$/, 'Số điện thoại phải gồm 10 số, bắt đầu bằng 0'),
    password: z.string().min(8).max(100),
    confirmPassword: z.string(),
  })
  .strict()
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirmPassword'],
  }); //body co truong la (vd: roleId) thi bao loi, khong cho tu chon role;

export type RegisterBodyType = z.infer<typeof RegisterBodySchema>;

export const LoginBodySchema = z
  .object({
    email: z.email(),
    password: z.string().min(1),
  })
  .strict();
export type LoginBodyType = z.infer<typeof LoginBodySchema>;
