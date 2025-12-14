import { INestApplication } from '@nestjs/common';
import {
  DatabaseProvider,
  DrizzleAsyncProvider,
} from '../src/drizzle/drizzle.provider';
import { seedGebruikers, clearGebruikers } from './seeds/gebruiker';
import { seedVerhaal, clearVerhaal } from './seeds/verhaal';
import { seedLocaties, clearLocaties } from './seeds/location';
import { createTestApp } from './helpers/create-app';
import request from 'supertest';
import { login, loginAdmin } from './helpers/login';
import testAuthHeader from './helpers/testAuthHeader';

describe('Locaties', () => {
  let app: INestApplication;
  let drizzle: DatabaseProvider;
  let userAuthToken: string;
  let adminAuthToken: string;

  const url = '/api/locaties';

  beforeAll(async () => {
    app = await createTestApp();
    drizzle = app.get(DrizzleAsyncProvider);

    await seedGebruikers(app, drizzle);
    await seedVerhaal(drizzle);
    await seedLocaties(drizzle);

    userAuthToken = await login(app);
    adminAuthToken = await loginAdmin(app);
  });

  afterAll(async () => {
    await clearLocaties(drizzle);
    await clearVerhaal(drizzle);
    await clearGebruikers(drizzle);
    await app.close();
  });

  describe('GET /api/locaties/:id', () => {
    it('should 200 and return a locatie', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/3`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual({
        id: 3,
        naam: 'stad',
        beschrijving: 'gewoon een stad',
        verhaal: expect.objectContaining({
          id: 2,
          isPrive: false,
          makerId: 1,
          omschrijving: 'verhaal van niemand',
          titel: "Jake's niet coole verhaal",
        }),
      });
    });

    it('should 404 when locatie does not exist', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/999`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe('Er bestaat geen locatie met deze id');
    });

    it('should 400 when id is not a number', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/abc`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });
  });

  describe('POST /api/locaties', () => {
    testAuthHeader(() =>
      request(app.getHttpServer()).post(url).send({
        naam: 'New Location',
        beschrijving: 'A new location description',
        verhaalId: 2,
      }),
    );

    it("should 403 when user tries to create locatie for another user's verhaal", async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          naam: 'New Location',
          beschrijving: 'A new location description',
          verhaalId: 1,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(403);
      expect(response.body.message).toBe(
        'Je hebt geen toestemming om een locatie aan te maken voor dit verhaal',
      );
    });

    it('should 201 and create a new locatie for own verhaal', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          naam: 'User Location',
          beschrijving: 'A location in user story',
          verhaalId: 2,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(201);
      expect(response.body.naam).toBe('User Location');
      expect(response.body.beschrijving).toBe('A location in user story');
      expect(response.body.verhaal.id).toBe(2);
    });

    it('should 400 when naam is missing', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          beschrijving: 'Description',
          verhaalId: 1,
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });

    it('should 400 when verhaalId is missing', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          naam: 'Location',
          beschrijving: 'Description',
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });

    it('should 400 when naam is too long', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          naam: 'a'.repeat(256),
          beschrijving: 'Description',
          verhaalId: 1,
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });
  });

  describe('PUT /api/locaties/:id', () => {
    testAuthHeader(() =>
      request(app.getHttpServer()).put(`${url}/1`).send({
        naam: 'Updated Location',
        beschrijving: 'Updated description',
        verhaalId: 1,
      }),
    );

    it("should 403 when user tries to update locatie for another user's verhaal", async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          naam: 'Updated Location',
          beschrijving: 'Updated description',
          verhaalId: 1,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(403);
      expect(response.body.message).toBe(
        'Je hebt geen toestemming om deze locatie bij te werken',
      );
    });

    it('should 200 and update locatie for own verhaal', async () => {
      // Create a locatie for user first
      const verhaalResponse = await request(app.getHttpServer())
        .post('/api/verhalen')
        .send({
          titel: 'User Story 2',
          omschrijving: 'Another story by user',
          isPrive: false,
          makerId: 1,
        })
        .auth(userAuthToken, { type: 'bearer' });

      const verhaalId = verhaalResponse.body.id;

      const createResponse = await request(app.getHttpServer())
        .post(url)
        .send({
          naam: 'User Location 2',
          beschrijving: 'A location in user story 2',
          verhaalId,
        })
        .auth(userAuthToken, { type: 'bearer' });

      const locatieId = createResponse.body.id;

      const response = await request(app.getHttpServer())
        .put(`${url}/${locatieId}`)
        .send({
          naam: 'Updated User Location',
          beschrijving: 'Updated description',
          verhaalId,
        })
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(200);
      expect(response.body.naam).toBe('Updated User Location');
      expect(response.body.beschrijving).toBe('Updated description');
    });

    it('should 404 when locatie does not exist', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/999`)
        .send({
          naam: 'Updated',
          beschrijving: 'Updated',
          verhaalId: 1,
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(404);
    });

    it('should 400 when naam is missing', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          beschrijving: 'Description',
          verhaalId: 1,
        })
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(400);
    });
  });

  describe('DELETE /api/locaties/:id', () => {
    testAuthHeader(() => request(app.getHttpServer()).delete(`${url}/1`));

    it("should 403 when user tries to delete locatie for another user's verhaal", async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/1`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(403);
      expect(response.body.message).toBe(
        'Je hebt geen toestemming om deze locatie te verwijderen',
      );
    });

    it('should 404 when locatie does not exist', async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/999`)
        .auth(adminAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(404);
    });
    it('should 204 and delete locatie for own verhaal', async () => {
      // Create a locatie for user first
      const response = await request(app.getHttpServer())
        .delete(`${url}/3`)
        .auth(userAuthToken, { type: 'bearer' });

      expect(response.statusCode).toBe(204);

      // Verify it's deleted
      const getResponse = await request(app.getHttpServer())
        .get(`${url}/3`)
        .auth(userAuthToken, { type: 'bearer' });
      expect(getResponse.statusCode).toBe(404);
    });
  });
});
