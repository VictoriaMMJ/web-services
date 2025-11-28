import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreatePersonageRequestDto,
  PersonageListResponseDto,
  PersonagesResponseDto,
} from './personage.dto';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import { personageRelaties, personages, posts } from 'src/drizzle/schema';
import { and, eq, getTableColumns } from 'drizzle-orm';
@Injectable()
export class PersonageService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) { }
  async getAll(): Promise<PersonageListResponseDto> {
    const items = await this.db.query.personages.findMany({
      columns: {
        id: true,
        firstName: true,
        lastName: true,
        foto: true,
        bio: true,
      },
      with: {
        gebruiker: true,
        verhaal: true,
      },
    });
    return { items };
  }

  async getById(id: number): Promise<PersonagesResponseDto> {
    const personage = await this.db.query.personages.findFirst({
      columns: {
        id: true,
        firstName: true,
        lastName: true,
        foto: true,
        bio: true,
      },
      where: eq(personages.id, id),
      with: {
        gebruiker: true,
        verhaal: true,
      },
    });

    if (!personage) {
      throw new NotFoundException('Er bestaat geen personage met deze id');
    }
    return personage;
  }

  async create(dto: CreatePersonageRequestDto): Promise<PersonagesResponseDto> {
    const [newPersonage] = await this.db
      .insert(personages)
      .values(dto)
      .$returningId();

    return this.getById(newPersonage.id);
  }
  async updateById(
    id: number,
    {
      firstName,
      lastName,
      foto,
      bio,
      verhaalId,
      userId,
    }: CreatePersonageRequestDto,
  ): Promise<PersonagesResponseDto> {
    await this.db
      .update(personages)
      .set({ firstName, lastName, foto, bio, verhaalId })
      .where(and(eq(personages.id, id), eq(personages.userId, userId)));
    return this.getById(id);
  }

  async deleteById(id: number): Promise<void> {
    const [verwijderd] = await this.db
      .delete(personages)
      .where(eq(personages.id, id));
    if (verwijderd.affectedRows === 0) {
      throw new NotFoundException('Er bestaat geen personage met deze id');
    }
  }

  async getRelationsFromPersonageID(
    personageId: number,
  ): Promise<PersonageListResponseDto> {
    const items = await this.db
      .select(getTableColumns(personages))
      .from(personageRelaties)
      .innerJoin(
        personages,
        eq(personages.id, personageRelaties.naarPersonageId),
      )
      .where(eq(personageRelaties.vanPersonageId, personageId));

    return { items };
  }

  async getPostsFromPersonageID(id: number) {
    const items = await this.db.query.posts.findMany({
      where: eq(posts.personageId, id),
      with: {
        locatie: true,
        personage: true,
        post: true,
      },
    });

    return { items };
  }

  async addRelation(vanId: number, naarId: number) {
    const exists = await this.db.query.personages.findFirst({
      where: eq(personages.id, naarId),
    });
    if (!exists) {
      throw new NotFoundException('Doelpersonage bestaat niet');
    }

    await this.db.insert(personageRelaties).values({
      vanPersonageId: vanId,
      naarPersonageId: naarId,
    });

    return this.getRelationsFromPersonageID(vanId);
  }

  async deleteRelation(vanId: number, naarId: number) {
    const [removed] = await this.db
      .delete(personageRelaties)
      .where(
        and(
          eq(personageRelaties.vanPersonageId, vanId),
          eq(personageRelaties.naarPersonageId, naarId),
        ),
      );

    if (removed.affectedRows === 0) {
      throw new NotFoundException('Relatie bestaat niet');
    }
  }
}
