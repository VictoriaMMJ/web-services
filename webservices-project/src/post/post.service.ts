import { Injectable, NotFoundException } from '@nestjs/common';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import {
  CreatePostRequestDto,
  PostDetailResponseDto,
  PostListResponseDto,
  PostResponseDto,
} from './post.dto';
import { eq } from 'drizzle-orm';
import { posts } from '../drizzle/schema';

@Injectable()
export class PostService {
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

  async create(dto: CreatePostRequestDto): Promise<PostDetailResponseDto> {
    const [newPost] = await this.db
      .insert(posts)
      .values({
        ...dto,
        datum: new Date(dto.datum),
      })
      .$returningId();

    return this.getById(newPost.id);
  }

  async updateById(
    id: number,
    { inhoud, datum, locatieId }: CreatePostRequestDto,
  ): Promise<PostDetailResponseDto> {
    await this.db
      .update(posts)
      .set({ inhoud, datum: new Date(datum), locatieId })
      .where(eq(posts.id, id));
    return this.getById(id);
  }

  async deleteById(id: number): Promise<void> {
    const [verwijderd] = await this.db.delete(posts).where(eq(posts.id, id));
    if (verwijderd.affectedRows === 0) {
      throw new NotFoundException('Geen posts met deze ID');
    }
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
