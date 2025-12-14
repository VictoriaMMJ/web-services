import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthConfig, ServerConfig } from '../config/configuration';
import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { User } from '../type/user';
import { JWTPayload } from '../type/auth';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import { LoginRequestDto } from '../session/session.dto';
import { eq } from 'drizzle-orm';
import { gebruikers } from '../drizzle/schema';
import { RegisterGebruikerRequestDto } from '../gebruiker/gebruiker.dto';
import { Role } from './roles';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService<ServerConfig>,
    private readonly jwtService: JwtService,
    @InjectDrizzle() private readonly db: DatabaseProvider,
  ) { }

  async hashPassword(password: string): Promise<string> {
    const authConfig = this.configService.get<AuthConfig>('auth');
    return await argon2.hash(password, {
      type: argon2.argon2id,
      hashLength: authConfig?.hashLength,
      timeCost: authConfig?.timeCost,
      memoryCost: authConfig?.memoryCost,
    });
  }
  async verifyPassword(password: string, hash: string): Promise<boolean> {
    return await argon2.verify(hash, password);
  }

  private signJwt(user: User): string {
    return this.jwtService.sign({
      sub: user.id,
      email: user.email,
      roles: user.roles,
    });
  }
  async verifyJwt(token: string): Promise<JWTPayload> {
    const payload = await this.jwtService.verifyAsync<JWTPayload>(token);
    if (!payload) throw new UnauthorizedException('invalid token');
    return payload;
  }

  async login({ email, password }: LoginRequestDto): Promise<string> {
    const user = await this.db.query.gebruikers.findFirst({
      where: eq(gebruikers.email, email),
    });
    if (!user) {
      throw new UnauthorizedException(
        'De gegeven email en/of watchwoord klopt niet',
      );
    }

    const passwordValid = await this.verifyPassword(
      password,
      user.passwordHash,
    );
    if (!passwordValid) {
      throw new UnauthorizedException(
        'De gegeven email en/of watchwoord klopt niet',
      );
    }

    return this.signJwt(user);
  }

  async register({
    firstName,
    username,
    lastName,
    email,
    password,
  }: RegisterGebruikerRequestDto): Promise<string> {
    // 👇 1
    const passwordHash = await this.hashPassword(password);

    // 👇 2
    const [newUser] = await this.db
      .insert(gebruikers)
      .values({
        firstName,
        username,
        lastName,
        email,
        passwordHash: passwordHash,
        roles: [Role.USER]
      })
      .$returningId();

    // 👇 4
    const gebruiker = await this.db.query.gebruikers.findFirst({
      where: eq(gebruikers.id, newUser.id),
    });

    // 👇 5
    return this.signJwt(gebruiker!);
  }
}
