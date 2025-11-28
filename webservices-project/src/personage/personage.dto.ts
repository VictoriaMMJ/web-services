import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { GebruikersResponseDto } from 'src/gebruiker/gebruiker.dto';
import { VerhaalResponseDto } from 'src/verhaal/verhaal.dto';

export class PersonagesResponseDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsString()
  @IsOptional()
  foto?: string | null;

  @IsString()
  @IsNotEmpty()
  bio: string;

  @IsOptional()
  gebruiker?: GebruikersResponseDto | null;

  @IsOptional()
  verhaal?: VerhaalResponseDto | null;
}

export class CreatePersonageRequestDto extends PersonagesResponseDto {
  @IsOptional()
  verhaalId?: number | null;

  @IsNotEmpty()
  userId: number;

  @IsNotEmpty()
  id: number;
}

export class UpdatePersonageRequestDto extends CreatePersonageRequestDto { }

export class PersonageListResponseDto {
  items: PersonagesResponseDto[];
}
