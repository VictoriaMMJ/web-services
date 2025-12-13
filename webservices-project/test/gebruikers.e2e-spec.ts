import { INestApplication } from '@nestjs/common';
import {
  DatabaseProvider,
  DrizzleAsyncProvider,
} from '../src/drizzle/drizzle.provider';
import { seedGebruikers } from './seeds/gebruiker';
import { createTestApp } from './helpers/create-app';
import { clearGebruikers } from './seeds/gebruiker';
import request from 'supertest';
import { login } from './helpers/login';

describe('Gebruikers', () => {
  let app: INestApplication;
  let drizzle: DatabaseProvider;
  let userAuthToken: string;

  const url = '/api/gebruikers';

  beforeAll(async () => {
    app = await createTestApp();
    drizzle = app.get(DrizzleAsyncProvider);

    await seedGebruikers(app, drizzle);

    userAuthToken = await login(app);
  });
  afterAll(async () => {
    await clearGebruikers(drizzle);
    await app.close();
  });

  describe('GET /api/gebruikers', () => {
    it('should 200 and return all gebruikers', async () => {
      const response = await request(app.getHttpServer())
        .get(url)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body.items.length).toBe(3);
      expect(response.body.items).toEqual(
        expect.arrayContaining([
          {
            id: 1,
            username: 'test.user',
            email: 'test.user@hogent.be',
            firstName: 'john',
            lastName: 'doe',
          },
          {
            id: 2,
            username: 'admin.user',
            email: 'admin.user@hogent.be',
            firstName: 'jane',
            lastName: 'doe',
          },
        ]),
      );
    });
  });
});
