import { Injectable, NotFoundException } from '@nestjs/common';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import { verhalen } from '../drizzle/schema';
import {
  createVerhaalRequestDto,
  VerhaalDetailResponseDto,
  VerhaalListResponseDto,
} from './verhaal.dto';
import { and, eq } from 'drizzle-orm';
import { Role } from '../auth/roles';

@Injectable()
export class VerhaalService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) { }

  async getAll(
    userId: number,
    roles: string[],
  ): Promise<VerhaalListResponseDto> {
    const items = await this.db.query.verhalen.findMany({
      columns: {
        id: true,
        titel: true,
        omschrijving: true,
        isPrive: true,
      },
      where: roles.includes(Role.ADMIN) //roep enkel je eigen verhalen op
        ? undefined
        : eq(verhalen.makerId, userId),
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

  async getById(
    id: number,
    userid: number,
    roles: string[],
  ): Promise<VerhaalDetailResponseDto> {
    const whereCondition = roles.includes(Role.ADMIN)
      ? eq(verhalen.id, id)
      : and(eq(verhalen.id, id), eq(verhalen.makerId, userid)); //Je mag enkel je eigen verhalen oproepen
    const verhaal = await this.db.query.verhalen.findFirst({
      columns: {
        id: true,
        titel: true,
        omschrijving: true,
        isPrive: true,
      },
      where: whereCondition,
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
    if (!verhaal) {
      throw new NotFoundException('Verhaal not found');
    }
    return verhaal;
  }

  async create(
    userId: number,
    dto: createVerhaalRequestDto,
  ): Promise<VerhaalDetailResponseDto> {
    const [newVerhaal] = await this.db
      .insert(verhalen)
      .values({ ...dto, makerId: userId })
      .$returningId();
    return this.getById(newVerhaal.id, userId, [Role.USER]);
  }

  async update(
    userId: number,
    roles: string[],
    id: number,
    dto: createVerhaalRequestDto,
  ): Promise<VerhaalDetailResponseDto> {
    const whereCondition = roles.includes(Role.ADMIN)
      ? eq(verhalen.id, id)
      : and(eq(verhalen.id, id), eq(verhalen.makerId, userId));
    await this.db
      .update(verhalen)
      .set({
        titel: dto.titel,
        omschrijving: dto.omschrijving,
        isPrive: dto.isPrive,
      })
      .where(whereCondition);
    return this.getById(id, userId, roles);
  }

  async deleteById(id: number, userId: number, roles: string[]): Promise<void> {
    const whereCondition = roles.includes(Role.ADMIN)
      ? eq(verhalen.id, id)
      : and(eq(verhalen.id, id), eq(verhalen.makerId, userId));
    const [verwijderd] = await this.db.delete(verhalen).where(whereCondition);
    if (verwijderd.affectedRows === 0) {
      throw new NotFoundException('Er bestaat geen verhaal met deze id');
    }
  }
}
