import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsString } from 'nestjs-swagger-dto';
import { PublicUserResponseDto } from '../gebruiker/gebruiker.dto';

export class VerhaalResponseDto {
  @ApiProperty({
    example: 1,
    description: 'De unieke id van het verhaal',
    minimum: 1,
    type: 'number',
  })
  id: number;

  @ApiProperty({
    example: 'Het Avontuur van de Dappere Ridder',
    description: 'De titel van het verhaal',
    type: 'string',
    maxLength: 255,
  })
  titel: string;

  @ApiProperty({
    example:
      'Een episch verhaal over moed en avontuur in een magisch koninkrijk.',
    description: 'De omschrijving van het verhaal',
    type: 'string',
  })
  omschrijving: string;

  @ApiProperty({
    example: false,
    description: 'Geeft aan of het verhaal privé is of niet',
    type: 'boolean',
  })
  isPrive: boolean;
}

export class VerhaalDetailResponseDto extends VerhaalResponseDto {
  @ApiProperty({
    type: () => PublicUserResponseDto,
    description: 'De gebruiker die dit verhaal heeft gemaakt',
  })
  gebruiker: PublicUserResponseDto;
}

export class createVerhaalRequestDto {
  @IsNumber({
    name: 'makerId',
    example: 1,
    description: 'De ID van de maker van het verhaal',
  })
  makerId: number;

  @IsString({
    example: 'Het Avontuur van de Dappere Ridder',
    description: 'De titel van het verhaal',
    maxLength: 255,
  })
  titel: string;

  @IsString({
    example:
      'Een episch verhaal over moed en avontuur in een magisch koninkrijk.',
    description: 'De omschrijving van het verhaal',
  })
  omschrijving: string;

  @IsBoolean({
    example: false,
    description: 'Geeft aan of het verhaal privé is of niet',
  })
  isPrive: boolean;
}

export class VerhaalListResponseDto {
  @ApiProperty({
    type: () => [VerhaalResponseDto],
    description: 'Lijst van verhalen',
    required: false,
  })
  items: VerhaalResponseDto[];
}
