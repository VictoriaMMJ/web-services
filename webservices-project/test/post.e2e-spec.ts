import { INestApplication } from '@nestjs/common';
import {
  DatabaseProvider,
  DrizzleAsyncProvider,
} from '../src/drizzle/drizzle.provider';
import { seedGebruikers, clearGebruikers } from './seeds/gebruiker';
import { seedVerhaal, clearVerhaal } from './seeds/verhaal';
import { seedPersonages, clearPersonages } from './seeds/personages';
import { seedPost, clearPost, POST_SEED } from './seeds/post';
import { createTestApp } from './helpers/create-app';
import request from 'supertest';
import { login, loginAdmin } from './helpers/login';
import testAuthHeader from './helpers/testAuthHeader';
import { seedLocaties } from './seeds/location';

describe('Posts', () => {
  let app: INestApplication;
  let drizzle: DatabaseProvider;
  let userAuthToken: string;
  let adminAuthToken: string;

  const url = '/api/posts';

  beforeAll(async () => {
    app = await createTestApp();
    drizzle = app.get(DrizzleAsyncProvider);

    await seedGebruikers(app, drizzle);
    await seedVerhaal(drizzle);
    await seedLocaties(drizzle);
    await seedPersonages(drizzle);
    await seedPost(drizzle);

    userAuthToken = await login(app);
    adminAuthToken = await loginAdmin(app);
  });

  afterAll(async () => {
    await clearPost(drizzle);
    await clearPersonages(drizzle);
    await clearVerhaal(drizzle);
    await clearGebruikers(drizzle);
    await app.close();
  });

  describe('GET /api/posts', () => {
    it('should 200 and return all posts', async () => {
      const response = await request(app.getHttpServer())
        .get(url)
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(200);
      expect(response.body.items.length).toBeGreaterThan(0);
      expect(response.body.items).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            id: expect.any(Number),
            inhoud: expect.any(String),
            isReactie: expect.any(Boolean),
            datum: expect.any(String),
          }),
        ]),
      );
    });
  });

  describe('GET /api/posts/:id', () => {
    it('should 200 and return a single post', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/1`)
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(200);
      expect(response.body.id).toBe(1);
      expect(response.body.inhoud).toBeDefined();
      expect(response.body.isReactie).toBeDefined();
      expect(response.body.datum).toBeDefined();
    });

    it('should 404 when post does not exist', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/999`)
        .auth(adminAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe('Geen post met deze ID');
    });

    it('should 400 when id is not a number', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/abc`)
        .auth(adminAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(400);
    });
    testAuthHeader(() => request(app.getHttpServer()).get(url));
  });

  describe('POST /api/posts', () => {
    testAuthHeader(() =>
      request(app.getHttpServer()).post(url).send({
        inhoud: 'New post',
        isReactie: false,
        datum: '2025-05-05',
        locatieId: null,
        postId: null,
      }),
    );

    it('should 201 and create a new post', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          inhoud: 'New post',
          isReactie: false,
          datum: '2025-05-05',
          locatieId: null,
          postId: null,
        })
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(201);
      expect(response.body.inhoud).toBe('New post');
      expect(response.body.isReactie).toBe(false);
    });

    it('should 400 when inhoud is missing', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          isReactie: false,
          datum: '2025-05-05',
          locatieId: null,
          postId: null,
        })
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(400);
    });

    it('should 400 when datum is missing', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          inhoud: 'New post',
          isReactie: false,
          locatieId: null,
          postId: null,
        })
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(400);
    });

    it('should 400 when datum is not a date', async () => {
      const response = await request(app.getHttpServer())
        .post(url)
        .send({
          inhoud: 'New post',
          isReactie: false,
          locatieId: null,
          postId: null,
          datum: 'abcde',
        })
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(400);
    });
  });

  describe('PUT /api/posts/:id', () => {
    testAuthHeader(() =>
      request(app.getHttpServer()).put(`${url}/1`).send({
        inhoud: 'Updated post',
        datum: '2025-05-06',
        locatieId: null,
      }),
    );

    it("should 404 when user tries to update another personage's post", async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/2`)
        .send({
          inhoud: 'Hacked post',
          datum: '2025-05-06',
          locatieId: null,
        })
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe('Geen post met deze ID');
    });

    it('should 200 and update post for own personage', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          inhoud: 'Updated post',
          datum: '2025-05-06',
          locatieId: null,
        })
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(200);
      expect(response.body.inhoud).toBe('Updated post');
    });

    it('should 404 when post does not exist', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/999`)
        .send({
          inhoud: 'Updated',
          datum: '2025-05-06',
          locatieId: null,
        })
        .auth(adminAuthToken, { type: 'bearer' })
        .set('personageid', '2');

      expect(response.statusCode).toBe(404);
    });

    it('should 400 when inhoud is missing', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          datum: '2025-05-06',
          locatieId: null,
        })
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(400);
    });

    it('should 400 when datum is missing', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          inhoud: 'Updated',
          locatieId: null,
        })
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(400);
    });

    it('should 400 when datum is not a date', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          datum: 'abc',
          inhoud: 'Updated',
          locatieId: null,
        })
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(400);
    });
  });

  describe('DELETE /api/posts/:id', () => {
    testAuthHeader(() => request(app.getHttpServer()).delete(`${url}/1`));

    it("should 404 when user tries to delete another personage's post", async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/2`)
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe('Geen post met deze ID');
    });

    it('should 204 and delete post for own personage', async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/1`)
        .auth(userAuthToken, { type: 'bearer' })
        .set('personageid', '1');

      expect(response.statusCode).toBe(204);
    });

    it('should 404 when post does not exist', async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/999`)
        .auth(adminAuthToken, { type: 'bearer' })
        .set('personageid', '2');

      expect(response.statusCode).toBe(404);
    });
  });
});
