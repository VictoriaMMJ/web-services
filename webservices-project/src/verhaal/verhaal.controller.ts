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
import { VerhaalService } from './verhaal.service';
import { PersonageService } from '../personage/personage.service';
import {
  createVerhaalRequestDto,
  VerhaalDetailResponseDto,
  VerhaalListResponseDto
} from './verhaal.dto';
import { PersonageListResponseDto } from '../personage/personage.dto';
import { LocatieService } from '../locatie/locatie.service';
import { LocatieListResponseDto } from '../locatie/locatie.dto';

import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Verhalen')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Niet geautoriseerd',
})
@ApiResponse({
  status: 404,
  description: 'Verhaal met de gegeven id niet gevonden',
})
@Controller('verhalen')
export class VerhaalController {
  constructor(
    private readonly verhaalService: VerhaalService,
    private readonly personageService: PersonageService,
    private readonly locatieService: LocatieService,
  ) { }
  @ApiResponse({
    status: 200,
    description: 'Verhalen succesvol opgehaald',
  })
  @Get()
  async getAllVerhalen(): Promise<VerhaalListResponseDto> {
    return this.verhaalService.getAll();
  }

  @ApiResponse({
    status: 200,
    description: 'Verhaal succesvol opgehaald',
  })
  @Get(':id')
  async getVerhaalById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<VerhaalDetailResponseDto> {
    return this.verhaalService.getById(Number(id));
  }

  @ApiResponse({
    status: 200,
    description: 'Personages van verhaal succesvol opgehaald',
  })
  @Get('/:id/personages')
  async getPersonagesFromVerhaal(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PersonageListResponseDto> {
    return this.personageService.getPersonagesByVerhaalId(id);
  }

  @ApiResponse({
    status: 200,
    description: 'Locaties van verhaal succesvol opgehaald',
  })
  @Get('/:id/locaties')
  async getLocatiesFromVerhaal(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<LocatieListResponseDto> {
    return this.locatieService.getLocatiesByVerhaalId(id);
  }

  @ApiResponse({
    status: 201,
    description: 'Verhaal succesvol aangemaakt',
  })
  @ApiResponse({
    status: 400,
    description: 'Ongeldige gegevens voor het aanmaken van een verhaal',
  })
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createVerhaal(
    @Body() dto: createVerhaalRequestDto,
  ): Promise<VerhaalDetailResponseDto> {
    return this.verhaalService.create(dto);
  }

  @ApiResponse({
    status: 200,
    description: 'Verhaal succesvol bijgewerkt',
  })
  @ApiResponse({
    status: 400,
    description: 'Ongeldige gegevens voor het bijwerken van het verhaal',
  })
  @Put(':id')
  async updateVerhaal(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: createVerhaalRequestDto,
  ): Promise<VerhaalDetailResponseDto> {
    return this.verhaalService.update(id, dto);
  }

  @ApiResponse({
    status: 204,
    description: 'Verhaal succesvol verwijderd',
  })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteVerhaal(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.verhaalService.deleteById(id);
  }
}
