import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreatePersonageRequestDto,
  PersonageDetailResponseDto,
  PersonageListResponseDto,
  PersonagesResponseDto,
  UpdatePersonageRequestDto,
} from './personage.dto';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import { gebruikers, personages, verhalen } from '../drizzle/schema';
import { eq, getTableColumns } from 'drizzle-orm';
import { UploadService } from '../upload/upload.service';

@Injectable()
export class PersonageService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
    private readonly uploadService: UploadService,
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
        gebruiker: {
          columns: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
        verhaal: true,
      },
    });
    return { items };
  }

  async getById(id: number): Promise<PersonageDetailResponseDto> {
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
        gebruiker: {
          columns: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
        verhaal: true,
      },
    });

    if (!personage) {
      throw new NotFoundException('Er bestaat geen personage met deze id');
    }
    return personage;
  }

  async create(dto: CreatePersonageRequestDto): Promise<PersonageDetailResponseDto> {
    const [newPersonage] = await this.db
      .insert(personages)
      .values(dto)
      .$returningId();

    return this.getById(newPersonage.id);
  }
  async updateById(
    id: number,
    { firstName, lastName, foto, bio, verhaalId }: UpdatePersonageRequestDto,
  ): Promise<PersonageDetailResponseDto> {
    // Get the old personage to retrieve the old foto filename
    const oldPersonage = await this.getById(id);

    // If a new foto is provided, delete the old one
    if (foto && oldPersonage.foto) {
      await this.uploadService.replaceFile(
        foto,
        oldPersonage.foto,
        './uploads/personages',
      );
    }

    await this.db
      .update(personages)
      .set({ firstName, lastName, foto, bio, verhaalId })
      .where(eq(personages.id, id));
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

  async getPersonagesByGebruikerId(
    id: number,
  ): Promise<PersonageListResponseDto> {
    const items = await this.db
      .select(getTableColumns(personages))
      .from(gebruikers)
      .innerJoin(personages, eq(gebruikers.id, personages.userId))
      .where(eq(gebruikers.id, id));
    return { items };
  }

  async getPersonagesByVerhaalId(
    id: number,
  ): Promise<PersonageListResponseDto> {
    const items = await this.db
      .select(getTableColumns(personages))
      .from(verhalen)
      .innerJoin(personages, eq(personages.verhaalId, verhalen.id))
      .where(eq(verhalen.id, id));

    return { items };
  }
}
