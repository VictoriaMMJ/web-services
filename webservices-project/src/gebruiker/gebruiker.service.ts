import { Injectable, NotFoundException } from '@nestjs/common';
import { GEBRUIKERS, Gebruiker } from 'api/mock_data';
import {
  CreateGebruikerRequestDto,
  GebruikerListResponseDto,
  GebruikersResponseDto,
} from './gebruiker.dto';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';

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

  getById(id: number): GebruikersResponseDto {
    const gebruiker = GEBRUIKERS.find((item: Gebruiker) => item.id === id);
    if (!gebruiker) {
      throw new NotFoundException('Er bestaat geen gebruiker met deze id');
    }
    return gebruiker;
  }

  create({
    username,
    email,
    password,
    firstName,
    lastName,
  }: CreateGebruikerRequestDto): GebruikersResponseDto {
    const newGebruiker = {
      id: Math.max(...GEBRUIKERS.map((item: Gebruiker) => item.id)) + 1,
      username,
      email,
      password,
      firstName,
      lastName,
    };
    GEBRUIKERS.push(newGebruiker);
    return newGebruiker;
  }
  updateById(
    id: number,
    {
      username,
      email,
      password,
      firstName,
      lastName,
    }: CreateGebruikerRequestDto,
  ): GebruikersResponseDto {
    let gebruiker = this.getById(id);
    if (gebruiker) {
      gebruiker = {
        id: id,
        username,
        email,
        password,
        firstName,
        lastName,
      };
    }
    return gebruiker;
  }

  deleteById(id: number): void {
    const index = GEBRUIKERS.findIndex((item: Gebruiker) => item.id === id);
    if (index >= 0) {
      GEBRUIKERS.splice(index, 1);
    }
  }
}
