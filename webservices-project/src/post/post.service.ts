import { Injectable, NotFoundException } from '@nestjs/common';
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
import { and, eq } from 'drizzle-orm';
import { posts } from '../drizzle/schema';
import { Role } from '../auth/roles';

@Injectable()
export class PostService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) { }
  async getAll(
    personage: number,
    roles: string[],
  ): Promise<PostListResponseDto> {
    const items = await this.db.query.posts.findMany({
      columns: {
        id: true,
        inhoud: true,
        isReactie: true,
        datum: true,
      },
      where: roles.includes(Role.ADMIN)
        ? undefined
        : eq(posts.personageId, personage),
      with: {
        locatie: true,
        personage: true,
        post: true,
      },
    });
    console.log(personage);
    return { items };
  }

  async getById(
    id: number,
    personage: number,
    roles: string[],
  ): Promise<PostDetailResponseDto> {
    const whereCondition = roles.includes(Role.ADMIN)
      ? eq(posts.id, id)
      : and(eq(posts.id, id), eq(posts.personageId, personage));
    const post = await this.db.query.posts.findFirst({
      columns: {
        id: true,
        inhoud: true,
        isReactie: true,
        datum: true,
      },
      where: whereCondition,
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

    return this.getById(newPost.id, personageId, [Role.USER]);
  }

  async updateById(
    id: number,
    personageId: number,
    roles: string[],
    { inhoud, datum, locatieId }: UpdatePostDto,
  ): Promise<PostDetailResponseDto> {
    const whereCondition = roles.includes(Role.ADMIN)
      ? eq(posts.id, id)
      : and(eq(posts.id, id), eq(posts.personageId, personageId));
    await this.db
      .update(posts)
      .set({ inhoud, datum: new Date(datum), locatieId })
      .where(whereCondition);
    return this.getById(id, personageId, roles);
  }

  async deleteById(
    id: number,
    personageId: number,
    roles: string[],
  ): Promise<void> {
    const whereCondition = roles.includes(Role.ADMIN)
      ? eq(posts.id, id)
      : and(eq(posts.id, id), eq(posts.personageId, personageId));
    const [result] = await this.db.delete(posts).where(whereCondition);

    if (result.affectedRows === 0) {
      throw new NotFoundException('no transaction with this id exists');
    }
  }
}
