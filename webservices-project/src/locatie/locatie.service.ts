import { Injectable, NotFoundException } from '@nestjs/common';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from 'src/drizzle/drizzle.provider';
import { createLocatieRequestDto, LocatieResponseDto } from './locatie.dto';
import { locaties } from 'src/drizzle/schema';
import { and, eq } from 'drizzle-orm';

@Injectable()
export class LocatieService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) { }
  async getById(id: number): Promise<LocatieResponseDto> {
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

  async create(dto: createLocatieRequestDto): Promise<LocatieResponseDto> {
    const [newLocatie] = await this.db
      .insert(locaties)
      .values(dto)
      .$returningId();
    return this.getById(newLocatie.id);
  }

  async updateById(
    id: number,
    { naam, beschrijving, verhaalId }: createLocatieRequestDto,
  ): Promise<LocatieResponseDto> {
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
}
