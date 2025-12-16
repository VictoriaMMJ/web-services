import { IsEmail } from 'class-validator';
import { IsString } from 'nestjs-swagger-dto';
import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateGebruikerRequestDto {
  @IsString({
    name: 'username',
    example: 'johndoe',
    description: 'De gebruikersnaam van de gebruiker',
    minLength: 2,
    maxLength: 32,
  })
  username: string;

  @IsString({
    name: 'email',
    example: 'john.doe@example.com',
    description: 'Het e-mailadres van de gebruiker',
  })
  @IsEmail()
  email: string;
}

export class PublicUserResponseDto {
  @ApiProperty({
    example: 1,
    description: 'De ID van de gebruiker',
    minimum: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'johndoe',
    description: 'De gebruikersnaam van de gebruiker',
    minLength: 2,
    maxLength: 32,
  })
  @Expose()
  username: string;

  @ApiProperty({
    example: 'John',
    description: 'De voornaam van de gebruiker',
    minLength: 2,
    maxLength: 64,
  })
  @Expose()
  firstName: string;

  @ApiProperty({
    example: 'Doe',
    description: 'De achternaam van de gebruiker',
    minLength: 2,
    maxLength: 64,
  })
  @Expose()
  lastName: string;
}

export class GebruikerListResponseDto {
  @ApiProperty({ type: () => [PublicUserResponseDto] })
  items: PublicUserResponseDto[];
}

export class RegisterGebruikerRequestDto {
  @IsString({
    name: 'username',
    example: 'johndoe',
    description: 'De gebruikersnaam van de gebruiker',
    minLength: 2,
    maxLength: 32,
  })
  username: string;

  @IsString({
    name: 'email',
    example: 'john.doe@hotmail.com',
    description: 'Het e-mailadres van de gebruiker',
  })
  @IsEmail()
  email: string;

  @IsString({
    name: 'password',
    example: 'StrongP@ssw0rd!',
    description: 'Het wachtwoord van de gebruiker',
    minLength: 8,
    maxLength: 255,
  })
  password: string;

  @IsString({
    name: 'firstName',
    example: 'John',
    description: 'De voornaam van de gebruiker',
    maxLength: 32,
    minLength: 2,
  })
  firstName: string;

  @IsString({
    name: 'lastName',
    example: 'Doe',
    description: 'De achternaam van de gebruiker',
    maxLength: 32,
    minLength: 2,
  })
  lastName: string;
}
