export interface JwtPayload {
  id: number;
  email: string;
  role: string;
}

export enum ROLE {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  USER = 'USER',
}
