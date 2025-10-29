import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreateGebruikerRequestDto,
  GebruikerDetailResponseDto,
  GebruikerListResponseDto,
  GebruikersResponseDto,
  UpdateGebruikerRequestDto,
} from './gebruiker.dto';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import { eq } from 'drizzle-orm';
import { gebruikers } from 'src/drizzle/schema';

@Injectable()
export class GebruikerService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) { }
  async getAll(): Promise<GebruikerListResponseDto> {
    const items = await this.db.query.gebruikers.findMany();
    return { items };
  }

  async getById(id: number): Promise<GebruikerDetailResponseDto> {
    const gebruiker = await this.db.query.gebruikers.findFirst({
      where: eq(gebruikers.id, id),
      with: {
        personages: {
          with: {
            gebruiker: true,
            verhaal: true,
          },
        },
        verhalen: {
          with: {
            gebruiker: true,
          },
        },
      },
    });

    if (!gebruiker) {
      throw new NotFoundException('Er bestaat geen gebruiker met deze id');
    }
    return gebruiker;
  }

  async create(
    gebruiker: CreateGebruikerRequestDto,
  ): Promise<GebruikersResponseDto> {
    const [newGebruiker] = await this.db
      .insert(gebruikers)
      .values(gebruiker)
      .$returningId();

    return this.getById(newGebruiker.id);
  }
  async updateById(
    id: number,
    gebruiker: UpdateGebruikerRequestDto,
  ): Promise<GebruikersResponseDto> {
    await this.db
      .update(gebruikers)
      .set(gebruiker)
      .where(eq(gebruikers.id, id));
    return this.getById(id);
  }

  async deleteById(id: number): Promise<void> {
    const [result] = await this.db
      .delete(gebruikers)
      .where(eq(gebruikers.id, id));

    if (result.affectedRows === 0) {
      throw new NotFoundException('No place with this id exists');
    }
  }
}
