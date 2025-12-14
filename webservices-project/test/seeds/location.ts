import { locaties } from '../../src/drizzle/schema';
import { DatabaseProvider } from '../../src/drizzle/drizzle.provider';

export const LOCATIES_SEED = [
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

  {
    id: 3,
    naam: 'stad',
    beschrijving: 'gewoon een stad',
    verhaalId: 2,
  },
];
export async function seedLocaties(db: DatabaseProvider) {
  await db.insert(locaties).values(LOCATIES_SEED);
}
export async function clearLocaties(db: DatabaseProvider) {
  await db.delete(locaties);
}
