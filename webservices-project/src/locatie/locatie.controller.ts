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
import { LocatieService } from './locatie.service';
import { ParseUserIdPipe } from '../auth/pipes/parseUserId.pipe';
import {
  createLocatieRequestDto,
  LocatieDetailResponseDto,
} from './locatie.dto';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Locaties')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Niet geautoriseerd',
})
@ApiResponse({
  status: 404,
  description: 'Locatie met de gegeven id niet gevonden',
})
@Controller('locaties')
export class LocatieController {
  constructor(private readonly locatieService: LocatieService) { }

  @ApiResponse({
    status: 200,
    description: 'Locatie succesvol opgehaald',
    type: LocatieDetailResponseDto,
  })
  @Get(':id')
  async getLocatieById(
    @Param('id', ParseUserIdPipe) id: number,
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
  ): Promise<LocatieDetailResponseDto> {
    return this.locatieService.create(dto);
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
  @Put(':id')
  async updateLocatie(
    @Param('id', ParseUserIdPipe) id: number,
    @Body() dto: createLocatieRequestDto,
  ): Promise<LocatieDetailResponseDto> {
    return this.locatieService.updateById(id, dto);
  }

  @ApiResponse({
    status: 204,
    description: 'Locatie succesvol verwijderd',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  async deleteLocatie(@Param('id', ParseUserIdPipe) id: number): Promise<void> {
    return this.locatieService.deleteById(id);
  }
}
