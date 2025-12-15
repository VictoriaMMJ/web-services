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
  BadRequestException,
  ParseIntPipe,
} from '@nestjs/common';
import {
  CreatePersonageRequestDto,
  UpdatePersonageRequestDto,
  PersonageListResponseDto,
  PersonagesResponseDto,
  RelatieListResponseDto,
  RelatieResponseDto,
  PersonageDetailResponseDto,
} from './personage.dto';

import { PersonageService } from './personage.service';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { CurrentPersonage } from '../auth/decorators/currentPersonage.decorator';
import { CurrentUser } from '../auth/decorators/curentUser.decorator';
import { type Session } from '../type/auth';
import { UploadService } from '../upload/upload.service';

import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Personages')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Niet geautoriseerd',
})
@Controller('personages')
export class PersonageController {
  constructor(
    private readonly personageService: PersonageService,
    private readonly uploadService: UploadService,
  ) { }
  @ApiResponse({
    status: 200,
    description: 'Personages succesvol opgehaald',
  })
  @Get()
  async getAllPersonages(
  ): Promise<PersonageListResponseDto> {
    return this.personageService.getAll();
  }

  @ApiResponse({
    status: 200,
    description: 'Personage succesvol opgehaald',
  })
  @ApiResponse({
    status: 404,
    description: 'Personage met de gegeven id niet gevonden',
  })
  @Get(':id')
  async getPersonageById(
    @CurrentPersonage() personage: { id: number },
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PersonageDetailResponseDto> {
    const personageId = personage ? personage.id : id;
    return this.personageService.getById(personageId);
  }

  @ApiResponse({
    status: 200,
    description: 'Relaties voor personage succesvol opgehaald',
  })
  @ApiResponse({
    status: 404,
    description: 'Personage met de gegeven id niet gevonden',
  })
  @Get('/:id/relaties')
  async getRelatiesForSelected(
    @Param('id', ParseIntPipe) id: number,
    @CurrentPersonage() personage: { id: number },
  ): Promise<RelatieListResponseDto> {
    const personageId = personage ? personage.id : id;
    return this.personageService.getRelatiesFromPersonageID(personageId);
  }

  @ApiResponse({
    status: 201,
    description: 'Relatie succesvol toegevoegd',
  })
  @ApiResponse({
    status: 404,
    description: 'Personage met de gegeven id niet gevonden',
  })
  @HttpCode(HttpStatus.CREATED)
  @Post(':id/relaties')
  async addRelation(
    @Param('id', ParseIntPipe) id: number,
    @CurrentPersonage() personage: { id: number },
    @Body()
    body: {
      naarPersonageId: number;
      relatieType:
        | 'vijanden'
        | 'ouder'
        | 'siblings'
        | 'kind'
        | 'vrienden'
        | null;
    },
  ): Promise<RelatieListResponseDto> {
    const personageId = personage ? personage.id : id;
    const dto: RelatieResponseDto = { vanPersonageId: personageId, ...body };

    return this.personageService.addRelation(
      dto.vanPersonageId,
      dto.naarPersonageId,
      dto.relatieType,
    );
  }

  @ApiResponse({
    status: 200,
    description: 'Relatie succesvol verwijderd',
  })
  @ApiResponse({
    status: 404,
    description: 'Personage met de gegeven id niet gevonden',
  })
  @Delete(':id/relaties/:naarId')
  async deleteRelation(
    @Param('id', ParseIntPipe) id: number,
    @Param('naarId', ParseIntPipe) naarId: number,
    @CurrentPersonage() personage: { id: number },
  ): Promise<RelatieListResponseDto> {
    const personageId = personage ? personage.id : id;
    return this.personageService.deleteRelation(personageId, naarId);
  }

  @ApiResponse({
    status: 201,
    description: 'Personage succesvol aangemaakt',
  })
  @ApiResponse({
    status: 400,
    description: 'Ongeldige gegevens voor het aanmaken van een personage',
  })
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
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body() createPersonageDto: CreatePersonageRequestDto,
    @CurrentUser() currentUser: Session,
  ): Promise<PersonageDetailResponseDto> {
    if (file) {
      const validation = this.uploadService.validateFile(file, {
        destination: './uploads/personages',
        allowedMimes: ['image/jpeg', 'image/png', 'image/webp'],
      });

      if (!validation.valid) {
        throw new BadRequestException(validation.error);
      }
      createPersonageDto.foto = file.filename;
    } else {
      createPersonageDto.foto = null;
    }
    return this.personageService.create(createPersonageDto, currentUser.id);
  }

  @ApiResponse({
    status: 200,
    description: 'Personage succesvol bijgewerkt',
    type: PersonagesResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Ongeldige gegevens voor het bijwerken van het personage',
  })
  @ApiResponse({
    status: 404,
    description: 'Personage met de gegeven id niet gevonden',
  })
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
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body() updatePersonageDto: UpdatePersonageRequestDto,
    @CurrentUser() currentUser: Session,
  ): Promise<PersonageDetailResponseDto> {
    if (file) {
      const validation = this.uploadService.validateFile(file, {
        destination: './uploads/personages',
        allowedMimes: ['image/jpeg', 'image/png', 'image/webp'],
      });
      if (!validation.valid) {
        throw new BadRequestException(validation.error);
      }
      updatePersonageDto.foto = file.filename;
    } else {
      updatePersonageDto.foto = null;
    }
    return this.personageService.updateById(
      id,
      updatePersonageDto,
      currentUser.id,
      currentUser.roles,
    );
  }

  @ApiResponse({
    status: 204,
    description: 'Personage succesvol verwijderd',
  })
  @ApiResponse({
    status: 404,
    description: 'Personage met de gegeven id niet gevonden',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  async deletePersonage(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() currentUser: Session,
  ): Promise<void> {
    return this.personageService.deleteById(
      id,
      currentUser.id,
      currentUser.roles,
    );
  }
}
