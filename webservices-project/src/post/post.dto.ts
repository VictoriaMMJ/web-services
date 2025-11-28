import { LocatieResponseDto } from 'src/locatie/locatie.dto';
import { PersonagesResponseDto } from 'src/personage/personage.dto';
import { IsDate } from 'class-validator';
import { Type } from 'class-transformer';

export class PostDto {
  inhoud: string;
  isReactie: boolean;

  @Type(() => Date)
  @IsDate()
  datum: Date;
  locatie?: LocatieResponseDto | null;
  personage?: PersonagesResponseDto | null;
}

export class PostResponseDto extends PostDto {
  post?: PostResponseDto | null; // twee keer extends om te vermijden dat we cyclisch bezig zijn
}


export class CreatePostRequestDto extends PostResponseDto {
  locatieId: number;
  personageId: number;
  postId?: number | null;
  id: number;
}

export class PostListResponseDto {
  items: PostResponseDto[];
}
