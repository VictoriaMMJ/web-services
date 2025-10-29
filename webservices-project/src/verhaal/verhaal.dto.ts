import { GebruikersResponseDto } from 'src/gebruiker/gebruiker.dto';

export class VerhaalResponseDto {
  titel: string;
  omschrijving: string;
  isPrive: boolean;
  maker?: GebruikersResponseDto | null; // null gezet om met personage te laten werken
}

export class createVerhaalRequestDto extends VerhaalResponseDto {
  id: number;
  makerId: number;
}
