import { VerhaalResponseDto } from 'src/verhaal/verhaal.dto';

export class LocatieResponseDto {
  naam: string;
  beschrijving: string;
  verhaal?: VerhaalResponseDto | null;
}

export class createLocatieRequestDto extends LocatieResponseDto {
  id: number;
  verhaalId: number;
}

