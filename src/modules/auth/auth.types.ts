export interface JwtPayload {
  sub: string;
  iat?: number;
  exp?: number;
}

export interface AuthUser {
  userId: string;
}
