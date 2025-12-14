import { drizzle } from 'drizzle-orm/mysql2';
import * as mysql from 'mysql2/promise';
import * as schema from './schema';
import * as argon2 from 'argon2';
import { Role } from 'auth/role';

const connection = mysql.createPool({
  uri: process.env.DATABASE_URL,
  connectionLimit: 5,
});

const db = drizzle(connection, {
  schema,
  mode: 'default',
});
async function hashPassword(password: string): Promise<string> {
  return argon2.hash(password, {
    type: argon2.argon2id,
    hashLength: 32,
    timeCost: 2,
    memoryCost: 2 ** 16,
  });
}
async function resetDatabase() {
  console.log('Resetting database...');

  await db.delete(schema.gebruikers);

  console.log('Database reset completed\n');
}

async function seedGebruikers() {
  console.log('📍 Seeding gebruikers...');

  await db.insert(schema.gebruikers).values([
    {
      id: 1,
      username: 'johnD',
      email: 'john.doe@hotmail.com',
      passwordHash: await hashPassword('jdww'),
      firstName: 'john',
      lastName: 'doe',
      roles: [Role.USER],
    },
    {
      id: 2,
      username: 'jane',
      email: 'jane.doe@hotmail.com',
      passwordHash: await hashPassword('janeww'),
      firstName: 'jane',
      lastName: 'doe',
      roles: [Role.USER],
    },
    {
      id: 3,
      username: 'jake',
      email: 'jake.doe@hotmail.com',
      passwordHash: await hashPassword('jakeww'),
      firstName: 'jake',
      lastName: 'doe',
      roles: [Role.USER],
    },
    {
      id: 4,
      username: 'eigenaar',
      email: 'admin@hotmail.com',
      passwordHash: await hashPassword('eigenaar'),
      firstName: 'eigenaar',
      lastName: 'site',
      roles: [Role.USER, Role.ADMIN],
    },
  ]);

  console.log('Gebruikers seeded successfully\n');
}

async function seedPersonages() {
  console.log('📍 Seeding personages...');

  await db.insert(schema.personages).values([
    {
      id: 1,
      firstName: 'john',
      lastName: 'doe',
      foto: '/john.png',
      bio: 'Dit is de bio van John Doe',
      userId: 1,
      verhaalId: null,
    },
    {
      id: 2,
      firstName: 'jane',
      lastName: 'doe',
      foto: '/jane.png',
      bio: 'Dit is de bio van Jane Doe',
      userId: 1,
      verhaalId: 1,
    },
    {
      id: 3,
      firstName: 'jake',
      lastName: 'doe',
      foto: '/jake.png',
      bio: 'Dit is de bio van Jake Doe',
      userId: 2,
      verhaalId: 1,
    },
  ]);

  console.log('Personages seeded successfully\n');
}

async function seedVerhalen() {
  console.log('📍 Seeding verhalen...');

  await db.insert(schema.verhalen).values([
    {
      id: 1,
      titel: "Jake's supercool verhaal",
      omschrijving: 'verhaal van jake en jane',
      isPrive: true,
      makerId: 2,
    },
  ]);

  console.log('verhalen seeded successfully\n');
}

async function seedLocaties() {
  console.log('📍 Seeding locaties...');

  await db.insert(schema.locaties).values([
    {
      id: 1,
      naam: 'huis',
      beschrijving: 'de huis van Jake',
      verhaalId: 1,
    },
    {
      id: 2,
      naam: 'huis',
      beschrijving: 'de huis van Jane',
      verhaalId: 1,
    },
  ]);

  console.log('locaties seeded successfully\n');
}

async function seedPost() {
  console.log('📍 Seeding Posts...');

  await db.insert(schema.posts).values([
    {
      id: 1,
      inhoud: 'Dit is een post',
      isReactie: false,
      datum: new Date('03/05/2025'),
      locatieId: null,
      personageId: 1,
      postId: null,
    },
    {
      id: 2,
      inhoud: 'Dit is een reactie',
      isReactie: true,
      datum: new Date('04/05/2025'),
      locatieId: 1,
      personageId: 3,
      postId: 1,
    },
  ]);

  console.log('posts seeded successfully\n');
}

async function seedPersonageRelaties() {
  console.log('📍 Seeding relaties...');

  await db.insert(schema.personageRelaties).values([
    {
      vanPersonageId: 1,
      naarPersonageId: 2,
      relatieType: 'vrienden',
    },
    {
      vanPersonageId: 2,
      naarPersonageId: 1,
      relatieType: 'vrienden',
    },
    {
      vanPersonageId: 2,
      naarPersonageId: 3,
      relatieType: 'siblings',
    },
    {
      vanPersonageId: 3,
      naarPersonageId: 2,
      relatieType: 'siblings',
    },
  ]);

  console.log('relaties seeded successfully\n');
}

async function main() {
  console.log('Starting database seeding...\n');

  await resetDatabase();
  await seedGebruikers();
  await seedVerhalen();
  await seedLocaties();
  await seedPersonages();
  await seedPost();
  await seedPersonageRelaties();

  console.log('Database seeding completed successfully!');
}

main()
  .then(async () => {
    await connection.end();
  })
  .catch(async (e) => {
    console.error(e);
    await connection.end();
    process.exit(1);
  });
