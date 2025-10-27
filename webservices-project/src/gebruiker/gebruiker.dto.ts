import { PersonagesResponseDto } from 'src/personage/personage.dto';

export class CreateGebruikerRequestDto {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export class UpdateGebruikerRequestDto extends CreateGebruikerRequestDto { }

export class GebruikersResponseDto extends CreateGebruikerRequestDto {
  id: number;
}

export class GebruikerListResponseDto {
  items: GebruikersResponseDto[];
}

export class GebruikerDetailResponseDto extends GebruikersResponseDto {
  personages: PersonagesResponseDto[];
}
