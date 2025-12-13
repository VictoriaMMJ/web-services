import { INestApplication } from '@nestjs/common';
import { AuthService } from '../../src/auth/auth.service';
import { DatabaseProvider } from '../../src/drizzle/drizzle.provider';
import { gebruikers } from '../../src/drizzle/schema';


export async function seedGebruikers(
  app: INestApplication,
  db: DatabaseProvider,
) {
  const authService = app.get(AuthService);
  const passwordHash = await authService.hashPassword('12345678');

  await db.insert(gebruikers).values([
    {
      id: 1,
      username: 'test.user',
      email: 'test.user@hogent.be',
      passwordHash: passwordHash,
      firstName: 'john',
      lastName: 'doe',
    },
    {
      id: 2,
      username: 'admin.user',
      email: 'admin.user@hogent.be',
      passwordHash: passwordHash,
      firstName: 'jane',
      lastName: 'doe',
    },
  ]);
}

export async function clearGebruikers(db: DatabaseProvider) {
  await db.delete(gebruikers);
}
