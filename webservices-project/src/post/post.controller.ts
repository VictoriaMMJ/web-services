import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import {
  CreatePostRequestDto,
  PostDetailResponseDto,
  PostListResponseDto
} from './post.dto';
import { PostService } from './post.service';

import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Posts')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Niet geautoriseerd',
})
@ApiResponse({
  status: 404,
  description: 'Post met de gegeven id niet gevonden',
})
@Controller('posts')
export class PostController {
  constructor(private readonly postService: PostService) { }
  @ApiResponse({
    status: 200,
    description: 'Posts succesvol opgehaald',
  })
  @Get()
  async getAllPosts(): Promise<PostListResponseDto> {
    return this.postService.getAll();
  }

  @ApiResponse({
    status: 200,
    description: 'Reacties op post succesvol opgehaald',
  })
  @Get()
  async getResponsesPost(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PostListResponseDto> {
    return this.postService.getResponses(id);
  }

  @ApiResponse({
    status: 200,
    description: 'Post succesvol opgehaald',
  })
  @Get(':id')
  async getPostById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PostDetailResponseDto> {
    return this.postService.getById(Number(id));
  }

  @ApiResponse({
    status: 201,
    description: 'Post succesvol aangemaakt',
  })
  @ApiResponse({
    status: 400,
    description: 'Ongeldige gegevens voor het aanmaken van een post',
  })
  @Post()
  async createPost(
    @Body() dto: CreatePostRequestDto,
  ): Promise<PostDetailResponseDto> {
    return this.postService.create(dto);
  }

  @ApiResponse({
    status: 200,
    description: 'Post succesvol bijgewerkt',
  })
  @ApiResponse({
    status: 400,
    description: 'Ongeldige gegevens voor het bijwerken van de post',
  })
  @Put(':id')
  async updatePost(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreatePostRequestDto,
  ): Promise<PostDetailResponseDto> {
    return this.postService.updateById(Number(id), dto);
  }
  @ApiResponse({
    status: 204,
    description: 'Post succesvol verwijderd',
  })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePost(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.postService.deleteById(Number(id));
  }
}
