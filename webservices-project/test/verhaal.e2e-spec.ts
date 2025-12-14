import { INestApplication } from '@nestjs/common';
import {
  DatabaseProvider,
  DrizzleAsyncProvider,
} from '../src/drizzle/drizzle.provider';
import { seedGebruikers, clearGebruikers } from './seeds/gebruiker';
import { seedVerhaal, clearVerhaal } from './seeds/verhaal';
import { createTestApp } from './helpers/create-app';
import request from 'supertest';
import { login, loginAdmin } from './helpers/login';
import testAuthHeader from './helpers/testAuthHeader';

describe('Verhalen', () => {
  let app: INestApplication;
  let drizzle: DatabaseProvider;
  let userAuthToken: string;
  let adminAuthToken: string;

  const url = '/api/verhalen';

  beforeAll(async () => {
    app = await createTestApp();
    drizzle = app.get(DrizzleAsyncProvider);

    await seedGebruikers(app, drizzle);
    await seedVerhaal(drizzle);

    userAuthToken = await login(app);
    adminAuthToken = await loginAdmin(app);
  });

  afterAll(async () => {
    await clearVerhaal(drizzle);
    await clearGebruikers(drizzle);
    await app.close();
  });

  describe('GET /api/verhalen', () => {
    testAuthHeader(() => request(app.getHttpServer()).get(url));

    it('should 200 and return verhalen for the user', async () => {
      const response = await request(app.getHttpServer())
        .get(url)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body.items.length).toBe(1);
    });

    it('should 200 and return all verhalen for admin', async () => {
      const response = await request(app.getHttpServer())
        .get(url)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body.items.length).toBe(2);
      expect(response.body.items).toEqual(
        expect.arrayContaining([
          {
            id: 1,
            titel: "Jake's supercool verhaal",
            omschrijving: 'verhaal van jake en jane',
            isPrive: true,
            gebruiker: expect.objectContaining({
              firstName: 'jane',
              id: 2,
              lastName: 'doe',
              username: 'admin.user',
            }),
          },
        ]),
      );
    });
  });

  describe('GET /api/verhalen/:id', () => {
    testAuthHeader(() => request(app.getHttpServer()).get(`${url}/1`));

    it("should 404 for regular user trying to access other user's verhaal", async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/1`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe('Verhaal not found');
    });

    it('should 200 and return a single verhaal for admin', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/1`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body.titel).toEqual("Jake's supercool verhaal");
      expect(response.body.omschrijving).toEqual('verhaal van jake en jane');
      expect(response.body.isPrive).toBeTruthy();
      expect(response.body.id).toBeTruthy();
      expect(response.body.gebruiker).toEqual({
        firstName: 'jane',
        id: 2,
        lastName: 'doe',
        username: 'admin.user',
      });
    });

    it('should 404 when verhaal does not exist', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/999`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe('Verhaal not found');
    });

    it('should 400 when id is not a number', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/abc`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });
  });

  describe('GET /api/verhalen/:id/personages', () => {
    it('should 200 and return personages for verhaal', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/1/personages`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('items');
      expect(Array.isArray(response.body.items)).toBe(true);
    });
  });

  describe('POST /api/verhalen', () => {
    testAuthHeader(() =>
      request(app.getHttpServer()).post(url).send({
        titel: 'New Story',
        omschrijving: 'A new story description',
        isPrive: false,
        makerId: 1,
      }),
    );

    it('should 201 and create a new verhaal', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          titel: 'New Story',
          omschrijving: 'A new story description',
          isPrive: false,
          makerId: 1,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(201);
      expect(response.body.id).toBeTruthy();
      expect(response.body.titel).toBe('New Story');
      expect(response.body.gebruiker).toEqual({
        firstName: 'john',
        id: 1,
        lastName: 'doe',
        username: 'test.user',
      });

      // Test that the user can now see their own verhaal in the list
      const listResponse = await request(app.getHttpServer())
        .get(url)
        .auth(userAuthToken, { type: 'bearer' });

      expect(listResponse.statusCode).toBe(200);
      expect(listResponse.body.items.length).toBe(2);
      expect(listResponse.body.items[1].titel).toBe('New Story');
    });

    it('should 400 when required fields are missing', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          titel: 'Incomplete Story',
          // missing omschrijving
          isPrive: false,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('omschrijving');
    });

    it('should 400 when titel is too long', async () => {
      const longTitel = 'a'.repeat(256);
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          titel: longTitel,
          omschrijving: 'Description',
          isPrive: false,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('titel');
    });

    it('should 400 when isPrive is not a boolean', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          titel: 'Title',
          omschrijving: 'Description',
          isPrive: 'true',
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('isPrive');
    });

    it('should 400 when titel is not a string', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          titel: 123,
          omschrijving: 'Description',
          isPrive: false,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('titel');
    });

    it('should 400 when omschrijving is not a string', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          titel: 'Title',
          omschrijving: 123,
          isPrive: false,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('omschrijving');
    });
  });

  describe('PUT /api/verhalen/:id', () => {
    testAuthHeader(() =>
      request(app.getHttpServer()).put(`${url}/1`).send({
        titel: 'Updated Story',
        omschrijving: 'Updated description',
        isPrive: false,
        makerid: 1,
      }),
    );

    it('should 200 and return the updated verhaal', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          titel: 'Updated Story',
          omschrijving: 'Updated description',
          isPrive: false,
          makerId: 1,
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual(
        expect.objectContaining({
          id: 1,
          titel: 'Updated Story',
          omschrijving: 'Updated description',
          isPrive: false,
        }),
      );
    });

    it('should 404 when updating a verhaal that does not exist', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/999`)
        .send({
          titel: 'Non-existent Story',
          omschrijving: 'Description',
          isPrive: false,
          makerId: 1,
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe('Verhaal not found');
    });

    it('should 400 when id is not a number', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/abc`)
        .send({
          titel: 'Title',
          omschrijving: 'Description',
          isPrive: false,
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });

    it('should 400 when missing required fields', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          titel: 'Updated Story',
          // missing omschrijving
          isPrive: false,
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('omschrijving');
    });

    it('should 400 when titel is too long', async () => {
      const longTitel = 'a'.repeat(256);
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          titel: longTitel,
          omschrijving: 'Description',
          isPrive: false,
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('titel');
    });

    it('should 400 when isPrive is not a boolean', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          titel: 'Title',
          omschrijving: 'Description',
          isPrive: 'true',
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('isPrive');
    });

    it('should 400 when titel is not a string', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          titel: 123,
          omschrijving: 'Description',
          isPrive: false,
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('titel');
    });

    it('should 400 when omschrijving is not a string', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          titel: 'Title',
          omschrijving: 123,
          isPrive: false,
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('omschrijving');
    });
  });

  describe('DELETE /api/verhalen/:id', () => {
    testAuthHeader(() => request(app.getHttpServer()).delete(`${url}/1`));

    it('should 204 and delete the verhaal', async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/1`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(204);
      expect(response.body).toEqual({});
    });

    it('should 404 when deleting a verhaal that does not exist', async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/999`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe('Er bestaat geen verhaal met deze id');
    });

    it('should 400 when id is not a number', async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/abc`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });
  });
});
