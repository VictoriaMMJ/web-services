import { PersonagesResponseDto } from 'src/personage/personage.dto';
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';
import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateGebruikerRequestDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  username: string;

  @IsString()
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(31)
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(31)
  lastName: string;
}

export class GebruikersResponseDto {
  @IsNotEmpty()
  id: number;
}

export class GebruikerListResponseDto {
  items: PublicUserResponseDto[];
}

export class GebruikerDetailResponseDto extends GebruikersResponseDto {
  personages: PersonagesResponseDto[];
}

export class PublicUserResponseDto {
  @Expose()
  id: number;
  @Expose()
  username: string;
  @Expose()
  firstName: string;
  @Expose()
  email: string;
  @Expose()
  lastName: string;
}

export class RegisterGebruikerRequestDto {
  @IsString()
  @MinLength(2)
  @MaxLength(255)
  username: string;

  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(128)
  password: string;

  @IsString()
  @MinLength(2)
  @MaxLength(31)
  firstName: string;

  @IsString()
  @MinLength(2)
  @MaxLength(31)
  lastName: string;


}
