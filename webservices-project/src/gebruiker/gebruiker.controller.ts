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
  CreateGebruikerRequestDto,
  GebruikerDetailResponseDto,
  GebruikerListResponseDto,
  GebruikersResponseDto,
  UpdateGebruikerRequestDto,
} from './gebruiker.dto';

import { GebruikerService } from './gebruiker.service';

@Controller('gebruikers')
export class GebruikerController {
  constructor(private readonly gebruikerService: GebruikerService) { }
  @Get()
  async getAllGebruikers(): Promise<GebruikerListResponseDto> {
    return this.gebruikerService.getAll();
  }

  @Get(':id')
  getGebruikerById(
    @Param('id') id: string,
  ): Promise<GebruikerDetailResponseDto> {
    return this.gebruikerService.getById(Number(id));
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createGebruiker(
    @Body() createGebruikerDto: CreateGebruikerRequestDto,
  ): Promise<GebruikersResponseDto> {
    return this.gebruikerService.create(createGebruikerDto);
  }
  @Put(':id')
  updateGebruiker(
    @Param('id') id: string,
    @Body() updateGebruikerDto: UpdateGebruikerRequestDto,
  ): Promise<GebruikersResponseDto> {
    return this.gebruikerService.updateById(Number(id), updateGebruikerDto);
  }

  @Delete(':id')
  deleteGebruiker(@Param('id') id: string): Promise<void> {
    return this.gebruikerService.deleteById(Number(id));
  }
}
