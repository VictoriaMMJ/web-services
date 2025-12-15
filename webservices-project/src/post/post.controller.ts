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
  PostListResponseDto,
  UpdatePostDto,
} from './post.dto';
import { PostService } from './post.service';

import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CurrentPersonage } from '../auth/decorators/currentPersonage.decorator';
import { CurrentUser } from '../auth/decorators/curentUser.decorator';
import { type Session } from '../type/auth';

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
  async getAllPosts(
    @CurrentPersonage() personage: number,
    @CurrentUser() user: Session,
  ): Promise<PostListResponseDto> {
    return this.postService.getAll(personage, user.roles);
  }

  @ApiResponse({
    status: 200,
    description: 'Reacties op post succesvol opgehaald',
  })
  @ApiResponse({
    status: 200,
    description: 'Post succesvol opgehaald',
  })
  @Get(':id')
  async getPostById(
    @CurrentUser() user: Session,
    @CurrentPersonage() personage: number,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PostDetailResponseDto> {
    return this.postService.getById(id, personage, user.roles);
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
  @HttpCode(HttpStatus.CREATED)
  async createPost(
    @CurrentPersonage() personage: number,
    @Body() dto: CreatePostRequestDto,
  ): Promise<PostDetailResponseDto> {
    return this.postService.create(dto, personage);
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
    @Body() dto: UpdatePostDto,
    @CurrentUser() user: Session,
    @CurrentPersonage() personage: number,
  ): Promise<PostDetailResponseDto> {
    return this.postService.updateById(id, personage, user.roles, dto);
  }
  @ApiResponse({
    status: 204,
    description: 'Post succesvol verwijderd',
  })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePost(
    @CurrentPersonage() personage: number,
    @CurrentUser() user: Session,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.postService.deleteById(id, personage, user.roles);
  }
}
