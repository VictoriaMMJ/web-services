import { ApiProperty } from '@nestjs/swagger';
import { MaxLength } from 'class-validator';
import { IsNumber, IsString } from 'nestjs-swagger-dto';
import { VerhaalResponseDto } from '../verhaal/verhaal.dto';


export class LocatieResponseDto {
  @ApiProperty({
    example: 1,
    description: 'De unieke id van de locatie',
    type: 'number',
  })
  id: number;

  @ApiProperty({
    example: 'Huis',
    description: 'De naam van de locatie',
    type: 'string',
    maxLength: 255,
  })
  naam: string;

  @ApiProperty({
    example: 'Een mooie plek in het verhaal',
    description: 'Beschrijving van de locatie',
    type: 'string',
  })
  beschrijving: string;
}

export class LocatieDetailResponseDto extends LocatieResponseDto {
  @ApiProperty({
    type: () => VerhaalResponseDto,
    description: 'Het verhaal waartoe de locatie behoort',
  })
  verhaal: VerhaalResponseDto;
}

export class createLocatieRequestDto {
  @IsString({
    name: 'naam',
    example: 'Huis',
    description: 'De naam van de locatie',
    maxLength: 255,
  })
  @MaxLength(255)
  naam: string;

  @IsNumber({
    name: 'verhaalId',
    example: 1,
    description: 'De id van het geconnecteerde verhaal',
  })
  verhaalId: number;

  @IsString({
    name: 'beschrijving',
    example: 'Een mooie plek in het verhaal',
    description: 'Beschrijving van de locatie',
  })
  beschrijving: string;
}

export class LocatieListResponseDto {
  @ApiProperty({
    type: () => [LocatieResponseDto],
    description: 'Lijst van locaties',
  })
  items: LocatieResponseDto[];
}
