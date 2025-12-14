import { DatabaseProvider } from '../../src/drizzle/drizzle.provider';
import { posts } from '../../src/drizzle/schema';

export const POST_SEED = [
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
];

export async function seedPost(db: DatabaseProvider) {
  await db.insert(posts).values(POST_SEED);
}

export async function clearPost(db: DatabaseProvider) {
  await db.delete(posts);
}
