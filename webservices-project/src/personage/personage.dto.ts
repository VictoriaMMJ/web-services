import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsArray } from 'class-validator';
import { IsNumber, IsString } from 'nestjs-swagger-dto';
import { PublicUserResponseDto } from '../gebruiker/gebruiker.dto';
import { VerhaalResponseDto } from '../verhaal/verhaal.dto';

export class PersonagesResponseDto {
  @ApiProperty({
    name: 'id',
    example: 1,
    description: 'De ID van het personage',
    type: 'number',
  })
  id: number;

  @ApiProperty({
    example: 'John',
    description: 'De voornaam van het personage',
    type: 'string',
    maxLength: 32,
  })
  firstName: string;

  @ApiProperty({
    example: 'Doe',
    description: 'De achternaam van het personage',
    type: 'string',
    maxLength: 32,
  })
  lastName: string;

  @ApiProperty({
    nullable: true,
    required: false,
    example: 'foto.jpg',
    description: 'De URL van de foto van het personage',
    type: 'string',
  })
  foto?: string | null;

  @ApiProperty({
    example: 'Een dappere ridder uit het koninkrijk.',
    description: 'De biografie van het personage',
    type: 'string',
  })
  bio: string;
}

export class PersonageDetailResponseDto extends PersonagesResponseDto {
  @ApiProperty({
    nullable: true,
    required: false,
    type: () => PublicUserResponseDto,
    description: 'De gebruiker die dit personage heeft aangemaakt',
  })
  gebruiker: PublicUserResponseDto;
  @ApiProperty({
    nullable: true,
    required: false,
    type: () => VerhaalResponseDto,
    description: 'Het verhaal waartoe dit personage behoort',
  })
  verhaal?: VerhaalResponseDto | null;
}

export class CreatePersonageRequestDto {
  @IsNumber({
    name: 'userId',
    example: 1,
    description: 'De ID van de gebruiker die dit personage aanmaakt',
  })
  userId: number;

  @IsNumber({
    name: 'verhaalId',
    example: 1,
    description: 'De ID van het verhaal waartoe dit personage behoort',
    optional: true,
    nullable: true,
  })
  verhaalId?: number | null;

  @IsString({
    description: 'De voornaam van het personage',
    maxLength: 32,
  })
  firstName: string;

  @IsString({
    description: 'De achternaam van het personage',
    maxLength: 32,
  })
  lastName: string;

  @IsString({
    nullable: true,
    optional: true,
    description: 'De URL van de foto van het personage',
  })
  foto?: string | null;

  @IsString({
    description: 'De biografie van het personage',
  })
  bio: string;
}

export class UpdatePersonageRequestDto {
  @IsNumber({
    name: 'verhaalId',
    example: 1,
    description: 'De ID van het verhaal waartoe dit personage behoort',
    optional: true,
    nullable: true,
  })
  verhaalId?: number | null;

  @IsString({
    description: 'De voornaam van het personage',
    maxLength: 32,
  })
  firstName: string;

  @IsString({
    description: 'De achternaam van het personage',
    maxLength: 32,
  })
  lastName: string;

  @IsString({
    nullable: true,
    optional: true,
    description: 'De URL van de foto van het personage',
  })
  foto?: string | null;

  @IsString({
    description: 'De biografie van het personage',
  })
  bio: string;
}

export class PersonageListResponseDto {
  @ApiProperty({
    type: () => [PersonagesResponseDto],
    description: 'Lijst van personages',
  })
  items: PersonagesResponseDto[];
}

export class RelatieResponseDto {
  @ApiProperty({
    example: 1,
    description: 'De ID van het personage dat de relatie heeft gestart',
    type: 'number',
  })
  vanPersonageId: number;
  @ApiProperty({
    example: 2,
    description: 'De ID van het personage dat de relatie ontvangt',
    type: 'number',
  })
  naarPersonageId: number;
  @ApiProperty({
    nullable: true,
    required: false,
    type: 'string',
    example: 'vrienden',
    description:
      'Het type relatie tussen de twee personages (vijanden, ouder, siblings, kind, vrienden)',
  })
  relatieType: 'vijanden' | 'ouder' | 'siblings' | 'kind' | 'vrienden' | null;
}

export class RelatieListResponseDto {
  @ApiProperty({
    type: () => [RelatieResponseDto],
    description: 'Lijst van relaties',
  })
  @IsArray()
  @IsOptional()
  items: RelatieResponseDto[];
}
