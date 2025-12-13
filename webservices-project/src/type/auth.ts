export interface JWTPayload {
  sub: number;
  email: string;
}

export interface Session {
  id: number;
  email: string;
  personageId: number;
}