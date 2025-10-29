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
} from '@nestjs/common';
import {
  CreatePersonageRequestDto,
  UpdatePersonageRequestDto,
  PersonageListResponseDto,
  PersonagesResponseDto,
} from './personage.dto';

import { PersonageService } from './personage.service';

@Controller('personages')
export class PersonageController {
  constructor(private readonly personageService: PersonageService) { }
  @Get()
  async getAllPersonages(): Promise<PersonageListResponseDto> {
    return this.personageService.getAll();
  }

  @Get(':id')
  getPersonageById(@Param('id') id: string): Promise<PersonagesResponseDto> {
    return this.personageService.getById(Number(id));
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createPersonage(
    @Body() createPersonageDto: CreatePersonageRequestDto,
  ): Promise<PersonagesResponseDto> {
    return this.personageService.create(createPersonageDto);
  }
  @Put(':id')
  updatePersonage(
    @Param('id') id: string,
    @Body() updatePersonageDto: UpdatePersonageRequestDto,
  ): Promise<PersonagesResponseDto> {
    return this.personageService.updateById(Number(id), updatePersonageDto);
  }

  @Delete(':id')
  deletePersonage(@Param('id') id: string): Promise<void> {
    return this.personageService.deleteById(Number(id));
  }
}
