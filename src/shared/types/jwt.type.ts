export interface AccessTokenPayloadCreate {
  userId: number;
  deviceId: number;
  roleId: number;
  roleName: string;
}

export interface AccessTokenPayload extends AccessTokenPayloadCreate {
  iat: number; // thoi diem ky (do JWT tu them)
  exp: number; // thoi diem het han
}

export interface RefreshTokenPayloadCreate {
  userId: number;
}
export interface RefreshTokenPayload extends RefreshTokenPayloadCreate {
  iat: number; // thoi diem ky (do JWT tu them)
  exp: number; // thoi diem het han
}
