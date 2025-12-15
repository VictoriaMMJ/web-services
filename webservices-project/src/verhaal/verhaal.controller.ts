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
  VerhaalListResponseDto,
} from './verhaal.dto';
import { PersonageListResponseDto } from '../personage/personage.dto';
import { LocatieService } from '../locatie/locatie.service';

import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/curentUser.decorator';
import { type Session } from '../type/auth';

@ApiTags('Verhalen')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Niet geautoriseerd',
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
  async getAllVerhalen(
    @CurrentUser() user: Session,
  ): Promise<VerhaalListResponseDto> {
    return this.verhaalService.getAll(user.id, user.roles);
  }

  @ApiResponse({
    status: 200,
    description: 'Verhaal succesvol opgehaald',
  })
  @ApiResponse({
    status: 404,
    description: 'Verhaal met de gegeven id niet gevonden',
  })
  @Get(':id')
  async getVerhaalById(
    @CurrentUser() user: Session,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<VerhaalDetailResponseDto> {
    return this.verhaalService.getById(id, user.id, user.roles);
  }

  @ApiResponse({
    status: 200,
    description: 'Personages van verhaal succesvol opgehaald',
  })
  @ApiResponse({
    status: 404,
    description: 'Verhaal met de gegeven id niet gevonden',
  })
  @Get(':id/personages')
  async getPersonagesFromVerhaal(
    @CurrentUser() user: Session,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PersonageListResponseDto> {
    return this.personageService.getPersonagesByVerhaalId(id);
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
    @CurrentUser() user: Session,
    @Body() dto: createVerhaalRequestDto,
  ): Promise<VerhaalDetailResponseDto> {
    return this.verhaalService.create(user.id, dto);
  }

  @ApiResponse({
    status: 200,
    description: 'Verhaal succesvol bijgewerkt',
  })
  @ApiResponse({
    status: 400,
    description: 'Ongeldige gegevens voor het bijwerken van het verhaal',
  })
  @ApiResponse({
    status: 404,
    description: 'Verhaal met de gegeven id niet gevonden',
  })
  @Put(':id')
  async updateVerhaal(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: Session,

    @Body() dto: createVerhaalRequestDto,
  ): Promise<VerhaalDetailResponseDto> {
    return this.verhaalService.update(user.id, user.roles, id, dto);
  }

  @ApiResponse({
    status: 204,
    description: 'Verhaal succesvol verwijderd',
  })
  @ApiResponse({
    status: 404,
    description: 'Verhaal met de gegeven id niet gevonden',
  })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteVerhaal(
    @CurrentUser() user: Session,

    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.verhaalService.deleteById(id, user.id, user.roles);
  }
}
