import { Injectable, NotFoundException } from '@nestjs/common';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import { gebruikers, verhalen } from '../drizzle/schema';
import {
  createVerhaalRequestDto,
  VerhaalDetailResponseDto,
  VerhaalListResponseDto,
  VerhaalResponseDto,
} from './verhaal.dto';
import { and, eq, getTableColumns } from 'drizzle-orm';

@Injectable()
export class VerhaalService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) { }

  async getAll(): Promise<VerhaalListResponseDto> {
    const items = await this.db.query.verhalen.findMany({
      columns: {
        id: true,
        titel: true,
        omschrijving: true,
        isPrive: true,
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
      },
    });
    return { items };
  }

  async getById(id: number): Promise<VerhaalDetailResponseDto> {
    const verhaal = await this.db.query.verhalen.findFirst({
      columns: {
        id: true,
        titel: true,
        omschrijving: true,
        isPrive: true,
      },
      where: eq(verhalen.id, id),
      with: { gebruiker: true },
    });
    if (!verhaal) {
      throw new NotFoundException('Verhaal not found');
    }
    return verhaal;
  }

  async create(dto: createVerhaalRequestDto): Promise<VerhaalDetailResponseDto> {
    const [newVerhaal] = await this.db
      .insert(verhalen)
      .values(dto)
      .$returningId();
    return this.getById(newVerhaal.id);
  }

  async update(
    id: number,
    { titel, omschrijving, isPrive, makerId }: createVerhaalRequestDto,
  ): Promise<VerhaalDetailResponseDto> {
    await this.db
      .update(verhalen)
      .set({ titel, omschrijving, isPrive })
      .where(and(eq(verhalen.id, id), eq(verhalen.makerId, makerId)));
    return this.getById(id);
  }

  async deleteById(id: number): Promise<void> {
    const [verwijderd] = await this.db
      .delete(verhalen)
      .where(eq(verhalen.id, id));
    if (verwijderd.affectedRows === 0) {
      throw new NotFoundException('Er bestaat geen verhaal met deze id');
    }
  }

  async getVerhalenByGebruikerId(id: number): Promise<VerhaalListResponseDto> {
    const items = await this.db
      .select(getTableColumns(verhalen))
      .from(gebruikers)
      .innerJoin(verhalen, eq(verhalen.makerId, gebruikers.id))
      .where(eq(gebruikers.id, id));

    return { items };
  }
}
