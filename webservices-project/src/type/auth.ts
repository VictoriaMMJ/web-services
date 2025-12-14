export interface JWTPayload {
  sub: number;
  email: string;
  roles: string[];
}

export interface Session {
  id: number;
  email: string;
  personageId: number;
  roles: string[];
}
