import { Injectable, NotFoundException } from '@nestjs/common';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import {
  createLocatieRequestDto,
  LocatieDetailResponseDto,
  LocatieListResponseDto,
  LocatieResponseDto,
} from './locatie.dto';
import { locaties, verhalen } from '../drizzle/schema';
import { and, eq, getTableColumns } from 'drizzle-orm';

@Injectable()
export class LocatieService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) { }
  async getById(id: number): Promise<LocatieDetailResponseDto> {
    const locatie = await this.db.query.locaties.findFirst({
      columns: {
        id: true,
        naam: true,
        beschrijving: true,
      },
      where: eq(locaties.id, id),
      with: {
        verhaal: true,
      },
    });
    if (!locatie) {
      throw new NotFoundException('Er bestaat geen locatie met deze id');
    }
    return locatie;
  }

  async create(dto: createLocatieRequestDto): Promise<LocatieDetailResponseDto> {
    const [newLocatie] = await this.db
      .insert(locaties)
      .values(dto)
      .$returningId();
    return this.getById(newLocatie.id);
  }

  async updateById(
    id: number,
    { naam, beschrijving, verhaalId }: createLocatieRequestDto,
  ): Promise<LocatieDetailResponseDto> {
    await this.db
      .update(locaties)
      .set({ naam, beschrijving })
      .where(and(eq(locaties.id, id), eq(locaties.verhaalId, verhaalId)));
    return this.getById(id);
  }

  async deleteById(id: number): Promise<void> {
    const [verwijderd] = await this.db
      .delete(locaties)
      .where(eq(locaties.id, id));
    if (verwijderd.affectedRows === 0) {
      throw new NotFoundException('er bestaat geen locatie met deze id');
    }
  }

  async getLocatiesByVerhaalId(id: number): Promise<LocatieListResponseDto> {
    const items = await this.db
      .select(getTableColumns(locaties))
      .from(verhalen)
      .innerJoin(locaties, eq(locaties.verhaalId, verhalen.id))
      .where(eq(verhalen.id, id));

    return { items };
  }
}
