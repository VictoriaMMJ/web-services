import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import {
  CreatePostRequestDto,
  PostListResponseDto,
  PostResponseDto,
} from './post.dto';
import { PostService } from './post.service';

@Controller('posts')
export class PostController {
  constructor(private readonly postService: PostService) { }
  @Get()
  async getAllPosts(): Promise<PostListResponseDto> {
    return this.postService.getAll();
  }

  @Get()
  async getResponsesPost(
    @Param('id') id: number,
  ): Promise<PostListResponseDto> {
    return this.postService.getResponses(id);
  }

  @Get(':id')
  async getPostById(@Param('id') id: string): Promise<PostResponseDto> {
    return this.postService.getById(Number(id));
  }

  @Post()
  async createPost(
    @Body() dto: CreatePostRequestDto,
  ): Promise<PostResponseDto> {
    return this.postService.create(dto);
  }

  @Put(':id')
  async updatePost(
    @Param('id') id: string,
    @Body() dto: CreatePostRequestDto,
  ): Promise<PostResponseDto> {
    return this.postService.updateById(Number(id), dto);
  }
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePost(@Param('id') id: string): Promise<void> {
    return this.postService.deleteById(Number(id));
  }
}
