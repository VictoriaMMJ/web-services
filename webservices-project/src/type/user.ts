import { gebruikers } from 'src/drizzle/schema';

export type User = typeof gebruikers.$inferInsert;
