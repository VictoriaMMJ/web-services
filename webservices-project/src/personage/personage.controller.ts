import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Put,
  Delete,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import {
  CreatePersonageRequestDto,
  UpdatePersonageRequestDto,
  PersonageListResponseDto,
  PersonagesResponseDto,
} from './personage.dto';

import { PersonageService } from './personage.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('personages')
export class PersonageController {
  constructor(private readonly personageService: PersonageService) { }
  @Get()
  async getAllPersonages(): Promise<PersonageListResponseDto> {
    return this.personageService.getAll();
  }

  @Get(':id')
  async getPersonageById(
    @Param('id') id: string,
  ): Promise<PersonagesResponseDto> {
    return this.personageService.getById(Number(id));
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(
    FileInterceptor('foto', {
      storage: diskStorage({
        destination: './uploads/personages',
        filename: (req, file, callback) => {
          const unique = Date.now() + '-' + Math.round(Math.random() * 1000);
          callback(null, unique + extname(file.originalname));
        },
      }),
    }),
  )
  async createPersonage(
    @UploadedFile() file: Express.Multer.File,
    @Body() createPersonageDto: CreatePersonageRequestDto,
  ): Promise<PersonagesResponseDto> {
    createPersonageDto.foto = file.filename;
    return this.personageService.create(createPersonageDto);
  }

  @Put(':id')
  @UseInterceptors(
    FileInterceptor('foto', {
      storage: diskStorage({
        destination: './uploads/personages',
        filename: (req, file, callback) => {
          const unique = Date.now() + '-' + Math.round(Math.random() * 1000);
          callback(null, unique + extname(file.originalname));
        },
      }),
    }),
  )
  async updatePersonage(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() updatePersonageDto: UpdatePersonageRequestDto,
  ): Promise<PersonagesResponseDto> {
    if (file) updatePersonageDto.foto = file.filename;
    return this.personageService.updateById(Number(id), updatePersonageDto);
  }

  @Delete(':id')
  async deletePersonage(@Param('id') id: string): Promise<void> {
    return this.personageService.deleteById(Number(id));
  }

  // get relaties
  // roept op van  personage
}
