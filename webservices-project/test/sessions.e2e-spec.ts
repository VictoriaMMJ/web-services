import { INestApplication } from '@nestjs/common';
import {
  DatabaseProvider,
  DrizzleAsyncProvider,
} from '../src/drizzle/drizzle.provider';
import { seedGebruikers } from './seeds/gebruiker';
import { clearGebruikers } from './seeds/gebruiker';
import { createTestApp } from './helpers/create-app';
import request from 'supertest';

describe('Sessions', () => {
  let app: INestApplication;
  let drizzle: DatabaseProvider;

  const url = '/api/sessions';

  beforeAll(async () => {
    app = await createTestApp();
    drizzle = app.get(DrizzleAsyncProvider);

    await clearGebruikers(drizzle);
    await seedGebruikers(app, drizzle);
  });

  afterAll(async () => {
    await clearGebruikers(drizzle);
    await app.close();
  });

  describe('POST /api/sessions', () => {
    it('should 200 and return token for valid credentials', async () => {
      const response = await request(app.getHttpServer()).post(url).send({
        email: 'test.user@hogent.be',
        password: '12345678',
      });

      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('token');
    });

    it('should 401 for invalid email', async () => {
      const response = await request(app.getHttpServer()).post(url).send({
        email: 'invalid@example.com',
        password: '12345678',
      });

      expect(response.statusCode).toBe(401);
      expect(response.body.message).toBe(
        'De gegeven email en/of watchwoord klopt niet',
      );
    });

    it('should 401 for invalid password', async () => {
      const response = await request(app.getHttpServer()).post(url).send({
        email: 'test.user@hogent.be',
        password: 'wrongpassword',
      });

      expect(response.statusCode).toBe(401);
      expect(response.body.message).toBe(
        'De gegeven email en/of watchwoord klopt niet',
      );
    });

    it('should 400 for missing fields', async () => {
      const response = await request(app.getHttpServer()).post(url).send({
        email: 'test.user@hogent.be',
        // missing password
      });

      expect(response.statusCode).toBe(400);
    });
  });
});
