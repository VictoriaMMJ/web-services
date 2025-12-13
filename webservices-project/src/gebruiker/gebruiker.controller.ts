import {
  Controller,
  Get,
  Param,
  Body,
  Put,
  Delete,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  GebruikerListResponseDto,
  PublicUserResponseDto,
  RegisterGebruikerRequestDto,
  UpdateGebruikerRequestDto,
} from './gebruiker.dto';

import { GebruikerService } from './gebruiker.service';
import { AuthService } from '../auth/auth.service';
import { LoginResponseDto } from '../session/session.dto';
import { Public } from '../auth/decorators/public.decorators';
import { CheckUserAccessGuard } from '../auth/guards/userAccess.guard';
import { CurrentUser } from '../auth/decorators/curentUser.decorator';
import { ParseUserIdPipe } from '../auth/pipes/parseUserId.pipe';
import { type Session } from '../type/auth';
import { VerhaalService } from '../verhaal/verhaal.service';
import { PersonageService } from '../personage/personage.service';

import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Gebruikers')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Niet geautoriseerd',
})
@ApiResponse({
  status: 404,
  description: 'Gebruiker met de gegeven id niet gevonden',
})
@Controller('gebruikers')
export class GebruikerController {
  constructor(
    private readonly gebruikerService: GebruikerService,
    private readonly authService: AuthService,
    private readonly verhaalService: VerhaalService,
    private readonly personageService: PersonageService,
  ) { }
  @ApiResponse({
    status: 200,
    description: 'Gebruikers succesvol opgehaald',
    type: GebruikerListResponseDto,
  })
  @Get()
  async getAllGebruikers(): Promise<GebruikerListResponseDto> {
    return this.gebruikerService.getAll();
  }

  @ApiResponse({
    status: 200,
    description: 'Gebruiker succesvol opgehaald',
  })
  @Get(':id')
  @UseGuards(CheckUserAccessGuard)
  async getGebruikerById(
    @Param('id', ParseUserIdPipe) id: 'me' | number,
    @CurrentUser() user: Session,
  ): Promise<PublicUserResponseDto> {
    const userId = id === 'me' ? user.id : id;
    return this.gebruikerService.getById(userId);
  }

  @ApiResponse({
    status: 200,
    description: 'Personages van gebruiker succesvol opgehaald',
  })
  @Get(':id/personages')
  @UseGuards(CheckUserAccessGuard)
  async getPersonagesByGebruikerId(
    @Param('id', ParseUserIdPipe) id: 'me' | number,
    @CurrentUser() user: Session,
  ) {
    const userId = id === 'me' ? user.id : id;
    return this.personageService.getPersonagesByGebruikerId(userId);
  }

  @ApiResponse({
    status: 200,
    description: 'Verhalen van gebruiker succesvol opgehaald',
  })
  @Get(':id/verhalen')
  @UseGuards(CheckUserAccessGuard)
  async getVerhalenByGebruikerId(
    @Param('id', ParseUserIdPipe) id: 'me' | number,
    @CurrentUser() user: Session,
  ) {
    const userId = id === 'me' ? user.id : id;
    return this.verhaalService.getVerhalenByGebruikerId(userId);
  }

  @ApiResponse({
    status: 201,
    description: 'Gebruiker succesvol geregistreerd',
  })
  @ApiResponse({
    status: 400,
    description: 'Ongeldige gegevens voor registratie',
  })
  @Public()
  @Post() // 👇 1
  async registerUser(
    @Body() registerDto: RegisterGebruikerRequestDto,
  ): Promise<LoginResponseDto> {
    const token = await this.authService.register(registerDto); // 👈 2
    return { token }; // 👈 3
  }

  @ApiResponse({
    status: 200,
    description: 'Gebruiker succesvol bijgewerkt',
  })
  @ApiResponse({
    status: 400,
    description: 'Ongeldige gegevens voor het bijwerken van de gebruiker',
  })
  @Put(':id')
  @UseGuards(CheckUserAccessGuard) // 👈
  async updateUserById(
    @Param('id', ParseUserIdPipe) id: 'me' | number, // 👈
    @CurrentUser() user: Session, // 👈
    @Body() dto: UpdateGebruikerRequestDto,
  ): Promise<PublicUserResponseDto> {
    return await this.gebruikerService.updateById(
      id === 'me' ? user.id : id, // 👈
      dto,
    );
  }

  @ApiResponse({
    status: 204,
    description: 'Gebruiker succesvol verwijderd',
  })
  @Delete(':id')
  @UseGuards(CheckUserAccessGuard) // 👈
  async deleteUserById(
    @Param('id', ParseUserIdPipe) id: 'me' | number, // 👈
    @CurrentUser() user: Session, // 👈
  ): Promise<void> {
    return await this.gebruikerService.deleteById(
      id === 'me' ? user.id : id, // 👈
    );
  }
}
