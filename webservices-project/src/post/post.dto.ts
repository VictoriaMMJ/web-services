import { LocatieResponseDto } from '../locatie/locatie.dto';
import { PersonagesResponseDto } from '../personage/personage.dto';
import { IsBoolean, IsDate, IsNumber, IsString } from 'nestjs-swagger-dto';
import { ApiProperty } from '@nestjs/swagger';

export class PostDto {
  @ApiProperty({
    example: 1,
    description: 'De ID van de post',
    type: 'number',
  })
  id: number;

  @ApiProperty({
    example: 'Dit is een voorbeeldpost.',
    description: 'De inhoud van de post',
    type: 'string',
  })
  inhoud: string;

  @ApiProperty({
    example: false,
    description: 'Geeft aan of de post een reactie is',
    type: 'boolean',
  })
  isReactie: boolean;

  @ApiProperty({
    example: '2024-01-01',
    description: 'De datum van de post',
    format: 'date-time',
    type: 'string',
  })
  datum: Date;
}

export class PostResponseDto extends PostDto {
  @ApiProperty({
    nullable: true,
    required: false,
    type: () => PostResponseDto,
    description: 'De parent post als dit een reactie is',
  })
  post?: PostResponseDto | null; // twee keer extends om te vermijden dat we cyclisch bezig zijn
}

export class PostDetailResponseDto extends PostResponseDto {
  @ApiProperty({
    type: () => LocatieResponseDto,
    description: 'De locatie waaraan deze post is gekoppeld',
  })
  locatie: LocatieResponseDto | null;

  @ApiProperty({
    type: () => PersonagesResponseDto,
    description: 'Het personage dat deze post heeft gemaakt',
  })
  personage?: PersonagesResponseDto;
}

export class CreatePostRequestDto {
  @IsNumber({
    name: 'locatieId',
    example: 1,
    description: 'De ID van de locatie waaraan deze post is gekoppeld',
    optional: true,
    nullable: true,
  })
  locatieId?: number | null;

  @IsNumber({
    name: 'postId',
    example: 1,
    description: 'De ID van de parent post als dit een reactie is',
    nullable: true,
    optional: true,
  })
  postId?: number | null;

  @IsString({
    description: 'De inhoud van de post',
    name: 'inhoud',
  })
  inhoud: string;

  @IsBoolean({
    description: 'Geeft aan of de post een reactie is',
    name: 'isReactie',
  })
  isReactie: boolean;

  @IsDate({
    description: 'De datum van de post',
    name: 'datum',
    format: 'date-time',
  })
  datum: Date;
}

export class UpdatePostDto {
  @IsNumber({
    name: 'locatieId',
    example: 1,
    description: 'De ID van de locatie waaraan deze post is gekoppeld',
    optional: true,
    nullable: true,
  })
  locatieId?: number | null;

  @IsString({
    description: 'De inhoud van de post',
    name: 'inhoud',
  })
  inhoud: string;

  @IsDate({
    description: 'De datum van de post',
    name: 'datum',
    format: 'date-time',
  })
  datum: Date;
}

export class PostListResponseDto {
  @ApiProperty({
    type: () => [PostResponseDto],
    description: 'Lijst van posts',
  })
  items: PostResponseDto[];
}

//TODO Query pagina's maken
// enum toevoegen voor relationtypes
