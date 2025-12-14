import { DatabaseProvider } from '../../src/drizzle/drizzle.provider';
import { verhalen } from '../../src/drizzle/schema';

export const VERHAAL_SEED = [
  {
    id: 1,
    titel: "Jake's supercool verhaal",
    omschrijving: 'verhaal van jake en jane',
    isPrive: true,
    makerId: 2,
  },
  {
    id: 2,
    titel: "Jake's niet coole verhaal",
    omschrijving: 'verhaal van niemand',
    isPrive: false,
    makerId: 1,
  },
];

export async function seedVerhaal(db: DatabaseProvider) {
  await db.insert(verhalen).values(VERHAAL_SEED);
}

export async function clearVerhaal(db: DatabaseProvider) {
  await db.delete(verhalen);
}
