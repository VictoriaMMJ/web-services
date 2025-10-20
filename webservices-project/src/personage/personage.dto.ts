export class CreatePersonageRequestDto {
  firstName: string;
  lastName: string;
  foto: string;
  bio: string;
}

export class UpdatePersonageRequestDto extends CreatePersonageRequestDto { }

export class PersonagesResponseDto extends CreatePersonageRequestDto {
  id: number;
}

export class PersonageListResponseDto {
  items: PersonagesResponseDto[];
}
