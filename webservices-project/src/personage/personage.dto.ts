import { GebruikersResponseDto } from 'src/gebruiker/gebruiker.dto';
import { VerhaalResponseDto } from 'src/verhaal/verhaal.dto';

export class PersonagesResponseDto {
  firstName: string;
  lastName: string;
  foto: string;
  bio: string;
  gebruiker?: GebruikersResponseDto |null;
  verhaal?: VerhaalResponseDto | null;
}


export class CreatePersonageRequestDto extends PersonagesResponseDto {
  verhaalId?: number | null;
  userId: number;
  id: number;
}

export class UpdatePersonageRequestDto extends CreatePersonageRequestDto { }


export class PersonageListResponseDto {
  items: PersonagesResponseDto[];
}
