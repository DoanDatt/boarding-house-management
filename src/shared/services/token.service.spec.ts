import { JwtService } from '@nestjs/jwt';
import { HashingService } from './hashing.service';
import { TokenService } from './token.service';

describe('TokenService', () => {
  const tokenService = new TokenService(new JwtService());
  const accessPayload = { userId: 1, deviceId: 2, roleId: 3, roleName: 'OWNER' };

  it('ký rồi verify access token, lấy lại đúng payload', async () => {
    const token = await tokenService.signAccessToken(accessPayload);
    const decoded = await tokenService.verifyAccessToken(token);

    expect(decoded).toMatchObject(accessPayload);
    expect(decoded.exp).toBeGreaterThan(decoded.iat);
  });

  it('2 token ký cùng lúc vẫn khác nhau (nhờ uuid)', async () => {
    const [a, b] = await Promise.all([
      tokenService.signRefreshToken({ userId: 1 }),
      tokenService.signRefreshToken({ userId: 1 }),
    ]);
    expect(a).not.toBe(b);
  });

  it('không cho dùng refresh token thay access token (khác secret)', async () => {
    const refreshToken = await tokenService.signRefreshToken({ userId: 1 });
    await expect(tokenService.verifyAccessToken(refreshToken)).rejects.toThrow();
  });

  it('từ chối token bị sửa', async () => {
    const token = await tokenService.signAccessToken(accessPayload);
    const tampered = token.slice(0, -2) + (token.endsWith('aa') ? 'bb' : 'aa');
    await expect(tokenService.verifyAccessToken(tampered)).rejects.toThrow();
  });

  it('băm refresh token: cùng đầu vào cùng kết quả, không lộ token gốc', () => {
    const hashed = tokenService.hashRefreshToken('abc');
    expect(hashed).toBe(tokenService.hashRefreshToken('abc'));
    expect(hashed).not.toContain('abc');
    expect(hashed).toHaveLength(64);
  });
});

describe('HashingService', () => {
  const hashingService = new HashingService();

  it('mật khẩu đúng thì khớp, sai thì không', async () => {
    const hashed = await hashingService.hash('MatKhau@123');

    expect(hashed).not.toBe('MatKhau@123');
    await expect(hashingService.compare('MatKhau@123', hashed)).resolves.toBe(true);
    await expect(hashingService.compare('sai-mat-khau', hashed)).resolves.toBe(false);
  });
});
