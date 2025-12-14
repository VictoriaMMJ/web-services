import { personages } from '../../src/drizzle/schema';
import { DatabaseProvider } from '../../src/drizzle/drizzle.provider';

export const PERSONAGES_SEED = [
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
    userId: 3,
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
];
export async function seedPersonages(db: DatabaseProvider) {
  await db.insert(personages).values(PERSONAGES_SEED);
}
export async function clearPersonages(db: DatabaseProvider) {
  await db.delete(personages);
}
