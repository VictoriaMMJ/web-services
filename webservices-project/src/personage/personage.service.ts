import { Injectable, NotFoundException } from '@nestjs/common';
import { PERSONAGES, Personage } from 'api/mock_data';
import {
  CreatePersonageRequestDto,
  PersonageListResponseDto,
  PersonagesResponseDto,
} from './personage.dto';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
@Injectable()
export class PersonageService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) { }
  async getAll(): Promise<PersonageListResponseDto> {
    const items = await this.db.query.personages.findMany();
    throw new Error('Nog nie geimplemented');

  }

  getById(id: number): PersonagesResponseDto {
    const personage = PERSONAGES.find((item: Personage) => item.id === id);
    if (!personage) {
      throw new NotFoundException('Er bestaat geen personage met deze id');
    }
    throw new Error('Nog nie geimplemented');
  }

  create({
    firstName,
    lastName,
    foto,
    bio,
  }: CreatePersonageRequestDto): PersonagesResponseDto {
    const newPersonage = {
      id: Math.max(...PERSONAGES.map((item: Personage) => item.id)) + 1,
      firstName,
      lastName,
      foto,
      bio,
    };
    PERSONAGES.push(newPersonage);
    throw new Error('Nog nie geimplemented');

  }
  updateById(
    id: number,
    { firstName, lastName, foto, bio }: CreatePersonageRequestDto,
  ): PersonagesResponseDto {
    throw new Error('Nog nie geimplemented');
  }

  deleteById(id: number): void {
    const index = PERSONAGES.findIndex((item: Personage) => item.id === id);
    if (index >= 0) {
      PERSONAGES.splice(index, 1);
    }
  }
}
