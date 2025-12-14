import { INestApplication } from '@nestjs/common';
import {
  DatabaseProvider,
  DrizzleAsyncProvider,
} from '../src/drizzle/drizzle.provider';
import { seedGebruikers } from './seeds/gebruiker';
import { createTestApp } from './helpers/create-app';
import { clearGebruikers } from './seeds/gebruiker';
import request from 'supertest';
import { login, loginAdmin } from './helpers/login';
import testAuthHeader from './helpers/testAuthHeader';
import { AuthService } from '../src/auth/auth.service';
import { eq } from 'drizzle-orm';
import { gebruikers } from '../src/drizzle/schema';

describe('Gebruikers', () => {
  let app: INestApplication;
  let drizzle: DatabaseProvider;
  let userAuthToken: string;
  let adminAuthToken: string;
  const url = '/api/gebruikers';

  beforeAll(async () => {
    app = await createTestApp();
    drizzle = app.get(DrizzleAsyncProvider);

    await seedGebruikers(app, drizzle);

    userAuthToken = await login(app);
    adminAuthToken = await loginAdmin(app);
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
      expect(response.body.items.length).toBe(2);
      expect(response.body.items).toEqual(
        expect.arrayContaining([
          {
            firstName: 'john',
            id: 1,
            lastName: 'doe',
            username: 'test.user',
          },
          {
            id: 2,
            username: 'admin.user',
            firstName: 'jane',
            lastName: 'doe',
          },
        ]),
      );
    });
    testAuthHeader(() => request(app.getHttpServer()).get(url));
  });

  describe('GET /api/gebruikers/:id', () => {
    it('should 403 when accessing another gebruiker', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/2`)
        .set('Authorization', `Bearer ${userAuthToken}`);

      expect(response.statusCode).toBe(403);
      expect(response.body.message).toBe('No gebruiker with this id exists');
    });

    it('should 404 when accessing not existing gebruiker', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/999`)
        .set('Authorization', `Bearer ${adminAuthToken}`);

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe(
        'Er bestaat geen gebruiker met deze id',
      );
    });

    it('should 200 and return a single gebruiker', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/1`)
        .auth(userAuthToken, { type: 'bearer' });
      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual({
        id: 1,
        username: 'test.user',
        firstName: 'john',
        lastName: 'doe',
      });
    });

    it('should 404 when requesting a non-existing user', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/999`)
        .set('Authorization', `Bearer ${userAuthToken}`);

      expect(response.statusCode).toBe(403);
      expect(response.body.message).toBe('No gebruiker with this id exists');
    });

    it('should 200 and return current user when id is "me"', async () => {
      const response = await request(app.getHttpServer())
        .get(`${url}/me`)
        .auth(userAuthToken, { type: 'bearer' });
      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual({
        id: 1,
        username: 'test.user',
        firstName: 'john',
        lastName: 'doe',
      });
    });

    testAuthHeader(() => request(app.getHttpServer()).get(`${url}/1`));
  });

  describe('POST /api/gebruikers', () => {
    it('should 201 and create a new gebruiker', async () => {
      const response = await request(app.getHttpServer()).post(url).send({
        username: 'new.user',
        password: 'securepassword',
        firstName: 'New',
        lastName: 'User',
        email: 'new.user@example.com',
      });
      expect(response.statusCode).toBe(201);
      expect(response.body.token).toBeTruthy();
    });

    it('should 400 when required fields are missing', async () => {
      const response = await request(app.getHttpServer()).post(url).send({
        username: 'incomplete.user',
        // missing password
        firstName: 'Incomplete',
        lastName: 'User',
        email: 'new.user@example.com',
      });
      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('password');
    });

    it('should 409 when email is already taken', async () => {
      const response = await request(app.getHttpServer()).post(url).send({
        username: 'existing.user',
        password: 'securepassword',
        firstName: 'Existing',
        lastName: 'User',
        email: 'test.user@hogent.be',
      });
      expect(response.statusCode).toBe(409);
      expect(response.body.message).toBe(
        'There is already a user with this email address',
      );
    });
    it('should 409 when username is already taken', async () => {
      const response = await request(app.getHttpServer()).post(url).send({
        username: 'test.user',
        password: 'securepassword',
        firstName: 'Existing',
        lastName: 'User',
        email: 'new.user@example.com',
      });
      expect(response.statusCode).toBe(409);
      expect(response.body.message).toBe(
        'A user with this name already exists',
      );
    });
    it('should 400 when username is too short', async () => {
      const response = await request(app.getHttpServer()).post(url).send({
        username: 'a',
        password: 'securepassword',
        firstName: 'Short',
        lastName: 'Username',
        email: 'new.user@example.com',
      });
      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('username');
    });
    it('should 400 when name is too short', async () => {
      const response = await request(app.getHttpServer()).post(url).send({
        username: 'valid.username',
        password: 'securepassword',
        firstName: 'A',
        lastName: 'B',
        email: 'new.user@example.com',
      });
      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('firstName');
    });
  });

  describe('PUT /api/gebruikers/:id', () => {
    it('should 200 and return the updated place', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          username: 'newname.user',
          email: 'johnnew@hotmail.com',
        })
        .set('Authorization', `Bearer ${userAuthToken}`);
      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual(
        expect.objectContaining({
          firstName: 'john',
          lastName: 'doe',
          id: 1,
          username: 'newname.user',
        }),
      );
    });

    it('should 409 for duplicate email', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          username: 'newname.user',
          email: 'admin.user@hogent.be',
        })
        .set('Authorization', `Bearer ${userAuthToken}`);
      expect(response.statusCode).toBe(409);
      expect(response.body.message).toEqual(
        'There is already a user with this email address',
      );
    });

    it('should 400 when missing username', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          email: 'test.user@hogent.be',
        })
        .set('Authorization', `Bearer ${userAuthToken}`);
      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('username');
    });

    it('should 400 when username is less than 2 characters', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/1`)
        .send({
          username: 'a',
          email: 'test@hogent.be',
        })
        .set('Authorization', `Bearer ${userAuthToken}`);
      expect(response.statusCode).toBe(400);
      expect(response.body.details.body).toHaveProperty('username');
    });

    it('should 404 when updating a user that does not exist', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/999`)
        .send({
          username: 'Johnathan',
          email: 'test@hogent.be',
        })
        .set('Authorization', `Bearer ${adminAuthToken}`);

      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe('No user found with this id');
    });

    it('should 200 when updating current user with "me"', async () => {
      const response = await request(app.getHttpServer())
        .put(`${url}/me`)
        .send({
          username: 'me.user',
          email: 'me@example.com',
        })
        .auth(userAuthToken, { type: 'bearer' });
      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual(
        expect.objectContaining({
          id: 1,
          username: 'me.user',
        }),
      );
    });

    it('should 403 with other than signed in user', async () => {
      const response = await request(app.getHttpServer())
        .delete(`${url}/3`)
        .set('Authorization', `Bearer ${userAuthToken}`);

      expect(response.statusCode).toBe(403);
      expect(response.body.message).toEqual('No gebruiker with this id exists');
    });

    testAuthHeader(() =>
      request(app.getHttpServer())
        .put(`${url}/1`)
        .send({ username: 'test', email: 'test@test.com' }),
    );

    describe('DELETE /api/gebruikers/:id', () => {
      let deleteAuthToken: string;
      let deleteUserId: number;

      beforeAll(async () => {
        const authService = app.get(AuthService);
        deleteAuthToken = await authService.register({
          firstName: 'delete',
          lastName: 'me',
          username: 'Delete User',
          email: 'delete.user@hogent.be',
          password: '12345678',
        });

        const deleteUser = await drizzle
          .select()
          .from(gebruikers)
          .where(eq(gebruikers.email, 'delete.user@hogent.be'));

        deleteUserId = deleteUser[0].id;
      });

      it('should 204 and return nothing', async () => {
        const response = await request(app.getHttpServer())
          .delete(`${url}/${deleteUserId}`)
          .set('Authorization', `Bearer ${deleteAuthToken}`);

        expect(response.statusCode).toBe(204);
        expect(response.body).toEqual({});
      });

      it('should 404 with not existing user', async () => {
        const response = await request(app.getHttpServer())
          .delete(`${url}/123`)
          .set('Authorization', `Bearer ${adminAuthToken}`);

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toEqual(
          'No gebruiker with this id exists',
        );
      });

      it('should 403 with other than signed in user', async () => {
        const response = await request(app.getHttpServer())
          .delete(`${url}/7`)
          .set('Authorization', `Bearer ${userAuthToken}`);

        expect(response.statusCode).toBe(403);
        expect(response.body.message).toEqual(
          'No gebruiker with this id exists',
        );
      });
      testAuthHeader(() => request(app.getHttpServer()).delete(`${url}/1`));
    });
  });
});
