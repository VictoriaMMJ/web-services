import { LocatieResponseDto } from 'src/locatie/locatie.dto';
import { PersonagesResponseDto } from 'src/personage/personage.dto';

export class PostDto {
  inhoud: string;
  isReactie: boolean;
  datum: Date;
  locatie?: LocatieResponseDto | null;
  personage?: PersonagesResponseDto | null;
}

export class PostResponseDto extends PostDto {
  post?: PostResponseDto | null; // twee keer extends om te vermijden dat we cyclisch bezig zijn
}

//TODO vraag om te stellen: moet ik bij de opmaak van mijn dto's steeds alles meegeven?

export class CreatePostRequestDto extends PostResponseDto {
  locatieId: number;
  personageId: number;
  postId?: number | null;
  id: number;
}

export class PostListResponseDto {
  items: PostResponseDto[];
}
