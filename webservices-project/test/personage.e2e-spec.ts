import { INestApplication } from '@nestjs/common';
import {
  DatabaseProvider,
  DrizzleAsyncProvider,
} from '../src/drizzle/drizzle.provider';
import { seedGebruikers, clearGebruikers } from './seeds/gebruiker';
import { seedVerhaal, clearVerhaal } from './seeds/verhaal';
import { seedPersonages, clearPersonages } from './seeds/personages';
import { createTestApp } from './helpers/create-app';
import request from 'supertest';
import { login, loginAdmin } from './helpers/login';
import testAuthHeader from './helpers/testAuthHeader';

describe('Personages', () => {
  let app: INestApplication;
  let drizzle: DatabaseProvider;
  let userAuthToken: string;
  let adminAuthToken: string;

  const url = '/api/personages';

  beforeAll(async () => {
    app = await createTestApp();
    drizzle = app.get(DrizzleAsyncProvider);

    await seedGebruikers(app, drizzle);
    await seedVerhaal(drizzle);
    await seedPersonages(drizzle);

    userAuthToken = await login(app);
    adminAuthToken = await loginAdmin(app);
  });

  afterAll(async () => {
    await clearPersonages(drizzle);
    await clearVerhaal(drizzle);
    await clearGebruikers(drizzle);
    await app.close();
  });

  describe('GET /api/personages', () => {
    it('should 200 and return all personages', async () => {
      const response = await request(app.getHttpServer())
        .get(url)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body.items.length).toBeGreaterThan(0);
      expect(response.body.items).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: expect.any(Number),
            firstName: expect.any(String),
            lastName: expect.any(String),
            bio: expect.any(String),
          }),
        ]),
      );
    });
  });

  describe('GET /api/personages/:id', () => {
    it('should 200 and return a single personage', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/1`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body.id).toBe(1);
      expect(response.body.firstName).toBeDefined();
      expect(response.body.lastName).toBeDefined();
      expect(response.body.bio).toBeDefined();
      expect(response.body.gebruiker).toBeDefined();
    });

    it('should 404 when personage does not exist', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/999`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe(
        'Er bestaat geen personage met deze id',
      );
    });

    it('should 400 when id is not a number', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/abc`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });
  });

  describe('GET /api/personages/:id/posts', () => {
    it('should 200 and return posts for personage', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/1/posts`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('items');
      expect(Array.isArray(response.body.items)).toBe(true);
    });
  });

  describe('GET /api/personages/:id/relaties', () => {
    it('should 200 and return relaties for personage', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/1/relaties`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('items');
      expect(Array.isArray(response.body.items)).toBe(true);
    });
  });

  describe('POST /api/personages', () => {
    testAuthHeader(() =>
      request(app.getHttpServer()).post(url).send({
        firstName: 'New',
        lastName: 'Personage',
        bio: 'A new personage',
        userId: 1,
      }),
    );

    it('should 201 and create a new personage for own user', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          firstName: 'John',
          lastName: 'Doe',
          bio: 'A brave knight',
          verhaalId: null,
          userId: 1,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(201);
      expect(response.body.firstName).toBe('John');
      expect(response.body.lastName).toBe('Doe');
      expect(response.body.bio).toBe('A brave knight');
      expect(response.body.id).toBeDefined();
    });

    it('should 400 when firstName is missing', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          lastName: 'Doe',
          bio: 'A new personage',
          userId: 1,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });

    it('should 400 when lastName is missing', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          firstName: 'John',
          bio: 'A new personage',
          userId: 1,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });

    it('should 400 when bio is missing', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          firstName: 'John',
          lastName: 'Doe',
          userId: 1,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });

    it('should 400 when firstName is too long', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          firstName: 'a'.repeat(33),
          lastName: 'Doe',
          bio: 'A new personage',
          userId: 1,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });

    it('should 400 when lastName is too long', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          firstName: 'John',
          lastName: 'a'.repeat(33),
          bio: 'A new personage',
          userId: 1,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });
  });

  describe('PUT /api/personages/:id', () => {
    testAuthHeader(() =>
      request(app.getHttpServer()).put(`${url}/1`).send({
        firstName: 'Updated',
        lastName: 'Personage',
        bio: 'Updated bio',
        userId: 1,
      }),
    );

    it("should 403 when user tries to update another user's personage", async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/2`)
        .send({
          firstName: 'Hacked',
          lastName: 'Name',
          bio: 'Hacked bio',
          verhaalId: null,
          foto: null,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(403);
      expect(response.body.message).toBe(
        'Je hebt geen toestemming om dit personage bij te werken',
      );
    });

    it('should 200 and update personage for own user', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          firstName: 'Jane',
          lastName: 'Smith Updated',
          bio: 'Updated bio',
          verhaalId: null,
          foto: null,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body.firstName).toBe('Jane');
      expect(response.body.lastName).toBe('Smith Updated');
      expect(response.body.bio).toBe('Updated bio');
    });

    it('should 200 and allow admin to update any personage', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          firstName: 'Admin Updated',
          lastName: 'Name',
          bio: 'Updated by admin',
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body.firstName).toBe('Admin Updated');
    });

    it('should 404 when personage does not exist', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/999`)
        .send({
          firstName: 'Updated',
          lastName: 'Personage',
          bio: 'Updated bio',
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(404);
    });

    it('should 400 when firstName is missing', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          lastName: 'Updated',
          bio: 'Updated bio',
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });
  });

  describe('POST /api/personages/:id/relaties', () => {
    testAuthHeader(() =>
      request(app.getHttpServer()).post(`${url}/1/relaties`).send({
        vanPersonageId: 1,
        naarPersonageId: 2,
        relatieType: 'vrienden',
      }),
    );

    it('should 201 and create a relation between personages', async () => {
      const response = await request(app.getHttpServer())
        .post(`${url}/1/relaties`)
        .send({
          vanPersonageId: 1,
          naarPersonageId: 2,
          relatieType: 'vrienden',
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(201);
      expect(response.body.items).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            relatieType: 'vrienden',
          }),
        ]),
      );
    });
  });

  describe('DELETE /api/personages/:id/relaties/:naarId', () => {
    testAuthHeader(() =>
      request(app.getHttpServer())
        .delete(`${url}/1/relaties/2`)
        .auth(userAuthToken, { type: 'bearer' }),
    );
    //TODO

    it('should 200 and delete a relation', async () => {
      // First create a relation
      await request(app.getHttpServer())
        .post(`${url}/1/relaties`)
        .send({
          vanPersonageId: 1,
          naarPersonageId: 2,
          relatieType: 'vijanden',
        })
        .auth(userAuthToken, { type: 'bearer' });

      const response = await request(app.getHttpServer())
        .delete(`${url}/1/relaties/2`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
    });
  });

  describe('DELETE /api/personages/:id', () => {
    testAuthHeader(() => request(app.getHttpServer()).delete(`${url}/1`));

    it("should 404 when user tries to delete another user's personage", async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/3`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe(
        'Er bestaat geen personage met deze id',
      );
    });

    it('should 204 and delete personage for own user', async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/1`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(204);

      // Verify it's deleted
      const getResponse = await request(app.getHttpServer())
        .get(`${url}/1`)
        .auth(userAuthToken, { type: 'bearer' });
      expect(getResponse.statusCode).toBe(404);
    });

    it('should 204 and allow admin to delete any personage', async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/2`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(204);

      // Verify it's deleted
      const getResponse = await request(app.getHttpServer())
        .get(`${url}/2`)
        .auth(adminAuthToken, { type: 'bearer' });
      expect(getResponse.statusCode).toBe(404);
    });

    it('should 404 when personage does not exist', async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/999`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(404);
    });
  });
});
