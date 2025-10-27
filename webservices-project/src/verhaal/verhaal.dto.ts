import { GebruikersResponseDto } from 'src/gebruiker/gebruiker.dto';

export class VerhaalResponseDto {
  id: number;
  titel: string;
  omschrijving: string;
  isPrive: boolean;
  maker: GebruikersResponseDto;
}
