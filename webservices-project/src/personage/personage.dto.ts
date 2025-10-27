import { GebruikersResponseDto } from 'src/gebruiker/gebruiker.dto';
import { VerhaalResponseDto } from 'src/verhaal/verhaal.dto';

export class CreatePersonageRequestDto {
  firstName: string;
  lastName: string;
  foto: string;
  bio: string;
  gebruiker: GebruikersResponseDto;
  verhaal: VerhaalResponseDto;
}

export class UpdatePersonageRequestDto extends CreatePersonageRequestDto { }

export class PersonagesResponseDto extends CreatePersonageRequestDto {
  id: number;
}

export class PersonageListResponseDto {
  items: PersonagesResponseDto[];
}
