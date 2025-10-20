import {
  int,
  mysqlTable,
  varchar,
  uniqueIndex,
  text,
  boolean,
  date,
  AnyMySqlColumn,
  mysqlEnum,
} from 'drizzle-orm/mysql-core';

import { relations } from 'drizzle-orm';

// unsigned -> strikt positief
//tinyint 1 bytes
//smallint 2 bytes
//mediumint 3 bytes
//int 4 bytes (Genoeg voor id) ->	4 294 967 295 unsigned
//bigint 8 bytes 2^64-1 unsigned
export const gebruikers = mysqlTable(
  'gebruikers',
  {
    id: int('id', { unsigned: true }).primaryKey().autoincrement(),
    username: varchar('name', { length: 31 }).notNull(), //32 is meestal de limiet
    email: varchar('email', { length: 255 }).notNull(), //langer dan dit gaat geen enkele email zijn
    password: varchar('password', { length: 255 }).notNull(), // NIET ACCURAART: MOET GEHASHT WORDEN
    firstName: varchar('firstName', { length: 63 }).notNull(), // 64 characters is genoeg voor een voornaam
    lastName: varchar('lastName', { length: 63 }).notNull(), // 64 characters is genoeg voor een achternaam
  },
  (table) => [
    uniqueIndex('idx_username_unique').on(table.username),
    uniqueIndex('idx_email_unique').on(table.email),
  ],
);
export const personages = mysqlTable('personages', {
  id: int('id', { unsigned: true }).primaryKey().autoincrement(),
  firstName: varchar('firstName', { length: 31 }).notNull(), //32 is meestal de limiet
  lastName: varchar('lastName', { length: 31 }).notNull(), //langer dan dit gaat geen enkele email zijn
  foto: text('foto').notNull(), //NIET ACCURAACT: gaat via multer moeten om bestandslocatie te fixen
  bio: text('bio').notNull(),
  userId: int('user_id', { unsigned: true })
    .references(() => gebruikers.id, { onDelete: 'cascade' })
    .notNull(),
  verhaalId: int('verhaal_id', { unsigned: true }).references(
    () => verhalen.id,
    { onDelete: 'set null' }, // setNull want verhaalId is optional
  ),
});

export const verhalen = mysqlTable('verhalen', {
  id: int('id', { unsigned: true }).primaryKey().autoincrement(),
  titel: varchar('titel', { length: 255 }).notNull(),
  omschrijving: text('omschrijving').notNull(),
  isPrive: boolean('is_prive').notNull(),
  makerId: int('maker_id', { unsigned: true })
    .references(() => gebruikers.id, { onDelete: 'cascade' })
    .notNull(),
});

export const locaties = mysqlTable('locaties', {
  id: int('id', { unsigned: true }).primaryKey().autoincrement(),
  naam: varchar('naam', { length: 255 }).notNull(),
  beschrijving: text('beschrijving').notNull(),
  verhaalId: int('verhaal_id', { unsigned: true })
    .references(
      () => verhalen.id,
      { onDelete: 'cascade' }, // cascade want de locaties moeten verwijdert worden
    )
    .notNull(),
});

export const posts = mysqlTable('posts', {
  id: int('id', { unsigned: true }).primaryKey().autoincrement(),

  inhoud: text('inhoud').notNull(),
  isReactie: boolean('soort').notNull(),
  datum: date('datum').notNull(),
  locatieId: int('locatie_id', { unsigned: true }).references(
    () => locaties.id,
    { onDelete: 'set null' },
  ),
  personageId: int('personage_id', { unsigned: true })
    .references(() => personages.id, { onDelete: 'cascade' })
    .notNull(),
  postId: int('post_id', { unsigned: true }).references(
    (): AnyMySqlColumn => posts.id,
    { onDelete: 'cascade' }, //nadeel hieraan: als parent comment verwijdert wordt, worden de children verwijdert. Geen manier om te fixen zonder soft delete
  ), // moet op deze methode voor self refrences
});

export const personageRelaties = mysqlTable('personage_relaties', {
  vanPersonageId: int('van_personage_id', { unsigned: true })
    .references(() => personages.id, { onDelete: 'cascade' })
    .notNull(),
  naarPersonageId: int('naar_personage_id', { unsigned: true })
    .references(() => personages.id, { onDelete: 'cascade' })
    .notNull(),
  relatieType: mysqlEnum(['vijanden', 'ouder', 'siblings', 'kind', 'vrienden']), //moet een relatie langs 2 kanten zijn? mss iets voor de frontend
});

export const gebruikerRelations = relations(gebruikers, ({ many }) => ({
  verhalen: many(verhalen),
  personages: many(verhalen),
}));

export const locatieRelations = relations(locaties, ({ many, one }) => ({
  posts: many(posts),
  verhalen: one(verhalen, {
    fields: [locaties.verhaalId],
    references: [verhalen.id],
  }),
}));

export const verhaalRelations = relations(verhalen, ({ many, one }) => ({
  locaties: many(locaties),
  personages: many(personages),
  gebruikers: one(gebruikers, {
    fields: [verhalen.makerId],
    references: [gebruikers.id],
  }),
}));

export const personageRelations = relations(personages, ({ many, one }) => ({
  posts: many(posts),
  personageRelaties: many(personageRelaties),
  gebruikers: one(gebruikers, {
    fields: [personages.userId],
    references: [gebruikers.id],
  }),
  verhalen: one(verhalen, {
    fields: [personages.verhaalId],
    references: [verhalen.id],
  }),
}));

export const postRelations = relations(posts, ({ one }) => ({
  locaties: one(locaties, {
    fields: [posts.locatieId],
    references: [locaties.id],
  }),
  personages: one(personages, {
    fields: [posts.personageId],
    references: [personages.id],
  }),

  posts: one(posts, {
    fields: [posts.postId],
    references: [posts.id],
  }),
}));
