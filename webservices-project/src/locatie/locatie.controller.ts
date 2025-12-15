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
import { LocatieService } from './locatie.service';
import {
  createLocatieRequestDto,
  LocatieDetailResponseDto,
} from './locatie.dto';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/curentUser.decorator';
import { type Session } from '../type/auth';

@ApiTags('Locaties')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Niet geautoriseerd',
})
@Controller('locaties')
export class LocatieController {
  constructor(private readonly locatieService: LocatieService) { }

  @ApiResponse({
    status: 200,
    description: 'Locatie succesvol opgehaald',
    type: LocatieDetailResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Locatie met de gegeven id niet gevonden',
  })
  @Get(':id')
  async getLocatieById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<LocatieDetailResponseDto> {
    return this.locatieService.getById(id);
  }

  @ApiResponse({
    status: 201,
    description: 'Locatie succesvol aangemaakt',
    type: LocatieDetailResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Ongeldige gegevens voor het aanmaken van een locatie',
  })
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createLocatie(
    @Body() dto: createLocatieRequestDto,
    @CurrentUser() currentUser: Session,
  ): Promise<LocatieDetailResponseDto> {
    return this.locatieService.create(dto, currentUser.id, currentUser.roles);
  }

  @ApiResponse({
    status: 200,
    description: 'Locatie succesvol bijgewerkt',
    type: LocatieDetailResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Ongeldige gegevens voor het bijwerken van de locatie',
  })
  @ApiResponse({
    status: 404,
    description: 'Locatie met de gegeven id niet gevonden',
  })
  @Put(':id')
  async updateLocatie(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: createLocatieRequestDto,
    @CurrentUser() currentUser: Session,
  ): Promise<LocatieDetailResponseDto> {
    return this.locatieService.updateById(
      id,
      dto,
      currentUser.id,
      currentUser.roles,
    );
  }

  @ApiResponse({
    status: 204,
    description: 'Locatie succesvol verwijderd',
  })
  @ApiResponse({
    status: 404,
    description: 'Locatie met de gegeven id niet gevonden',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  async deleteLocatie(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() currentUser: Session,
  ): Promise<void> {
    return this.locatieService.deleteById(
      id,
      currentUser.id,
      currentUser.roles,
    );
  }
}
