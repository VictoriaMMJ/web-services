import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import {
  CreatePostRequestDto,
  PostDetailResponseDto,
  PostListResponseDto,
  UpdatePostDto,
} from './post.dto';
import { eq } from 'drizzle-orm';
import { posts } from '../drizzle/schema';

@Injectable()
export class PostService {
  //TODO currentupersonage posts
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) { }
  async getAll(): Promise<PostListResponseDto> {
    const items = await this.db.query.posts.findMany({
      columns: {
        id: true,
        inhoud: true,
        isReactie: true,
        datum: true,
      },
      with: {
        locatie: true,
        personage: true,
        post: true,
      },
    });
    return { items };
  }

  async getResponses(postid: number): Promise<PostListResponseDto> {
    const items = await this.db.query.posts.findMany({
      columns: {
        id: true,
        inhoud: true,
        isReactie: true,
        datum: true,
      },
      where: eq(posts.postId, postid),
      with: {
        locatie: true,
        personage: true,
        post: true,
      },
    });
    return { items };
  }

  async getById(id: number): Promise<PostDetailResponseDto> {
    const post = await this.db.query.posts.findFirst({
      columns: {
        id: true,
        inhoud: true,
        isReactie: true,
        datum: true,
      },
      where: eq(posts.id, id),
      with: {
        locatie: true,
        personage: true,
        post: true,
      },
    });

    if (!post) {
      throw new NotFoundException('Geen post met deze ID');
    }

    return post;
  }

  async create(
    dto: CreatePostRequestDto,
    personageId: number,
  ): Promise<PostDetailResponseDto> {
    const [newPost] = await this.db
      .insert(posts)
      .values({
        ...dto,
        personageId,
        datum: new Date(dto.datum),
      })
      .$returningId();

    return this.getById(newPost.id);
  }

  async updateById(
    id: number,
    personageId: number,
    { inhoud, datum, locatieId }: UpdatePostDto,
  ): Promise<PostDetailResponseDto> {
    const post = await this.db.query.posts.findFirst({
      where: eq(posts.id, id),
    });

    if (!post) {
      throw new NotFoundException('Geen post met deze ID');
    }

    if (post.personageId !== personageId) {
      throw new ForbiddenException(
        'Je hebt geen toestemming om deze post bij te werken',
      );
    }

    await this.db
      .update(posts)
      .set({ inhoud, datum: new Date(datum), locatieId })
      .where(eq(posts.id, id));
    return this.getById(id);
  }

  async deleteById(id: number, personageId: number): Promise<void> {
    const post = await this.db.query.posts.findFirst({
      where: eq(posts.id, id),
    });

    if (!post) {
      throw new NotFoundException('Geen post met deze ID');
    }

    if (post.personageId !== personageId) {
      throw new ForbiddenException(
        'Je hebt geen toestemming om deze post te verwijderen',
      );
    }

    await this.db.delete(posts).where(eq(posts.id, id));
  }

  async getPostsFromPersonageID(id: number) {
    const items = await this.db.query.posts.findMany({
      columns: {
        id: true,
        inhoud: true,
        isReactie: true,
        datum: true,
      },
      where: eq(posts.personageId, id),
      with: {
        locatie: true,
        personage: true,
        post: true,
      },
    });

    return { items };
  }
}
