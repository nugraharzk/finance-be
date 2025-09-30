export interface JwtPayload {
  sub: string; // user ID
  email: string;
  hhId?: string; // household ID
  role?: string; // user role in household
  iat?: number; // issued at
  exp?: number; // expires at
}

export interface AuthenticatedUser extends JwtPayload {
  sub: string;
  email: string;
  hhId?: string;
  role?: string;
}