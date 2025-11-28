import { Injectable, NotFoundException } from '@nestjs/common';
import {
  GebruikerListResponseDto,
  PublicUserResponseDto,
  UpdateGebruikerRequestDto,
} from './gebruiker.dto';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import { eq } from 'drizzle-orm';
import { gebruikers } from 'src/drizzle/schema';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class GebruikerService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) { }
  async getAll(): Promise<GebruikerListResponseDto> {
    const userList = await this.db.query.gebruikers.findMany();
    const items = userList.map((u) =>
      plainToInstance(PublicUserResponseDto, u, {
        excludeExtraneousValues: true,
      }),
    );
    return { items };
  }

  async getById(id: number): Promise<PublicUserResponseDto> {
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
    return plainToInstance(PublicUserResponseDto, gebruiker, {
      excludeExtraneousValues: true,
    });
  }

  // async create(
  //   gebruiker: CreateGebruikerRequestDto,
  // ): Promise<GebruikersResponseDto> {
  //   const [newGebruiker] = await this.db
  //     .insert(gebruikers)
  //     .values(gebruiker)
  //     .$returningId();

  //   return this.getById(newGebruiker.id);
  // }
  async updateById(
    id: number,
    changes: UpdateGebruikerRequestDto,
  ): Promise<PublicUserResponseDto> {
    const [result] = await this.db
      .update(gebruikers)
      .set(changes)
      .where(eq(gebruikers.id, id));
    if (result.affectedRows === 0)
      throw new NotFoundException('No user found with this id');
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

  async getPersonagesByGebruikerId(id: number) {
    const gebruiker = await this.db.query.gebruikers.findFirst({
      where: eq(gebruikers.id, id),
      with: {
        personages: {
          with: {
            gebruiker: true,
            verhaal: true,
          },
        },
      },
    });

    if (!gebruiker) {
      throw new NotFoundException('Er bestaat geen gebruiker met deze id');
    }

    return { items: gebruiker.personages };
  }

  async getVerhalenByGebruikerId(id: number) {
    const gebruiker = await this.db.query.gebruikers.findFirst({
      where: eq(gebruikers.id, id),
      with: {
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

    return { items: gebruiker.verhalen };
  }
}
