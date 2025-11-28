import {
  Controller,
  Get,
  Param,
  Body,
  Put,
  Delete,
  ParseIntPipe,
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
import { AuthService } from 'src/auth/auth.service';
import { LoginResponseDto } from 'src/session/session.dto';
import { Public } from 'src/auth/decorators/public.decorators';
import { CheckUserAccessGuard } from 'src/auth/guards/userAccess.guard';
import { CurrentUser } from 'src/auth/decorators/curentUser.decorator';
import { ParseUserIdPipe } from 'src/auth/pipes/parseUserId.pipe';
import { type Session } from 'src/type/auth';

@Controller('gebruikers')
export class GebruikerController {
  constructor(
    private readonly gebruikerService: GebruikerService,
    private readonly authService: AuthService,
  ) { }
  @Get()
  async getAllGebruikers(): Promise<GebruikerListResponseDto> {
    return this.gebruikerService.getAll();
  }

  @Get(':id')
  @UseGuards(CheckUserAccessGuard)
  getGebruikerById(
    @Param('id', ParseUserIdPipe) id: 'me' | number,
    @CurrentUser() user: Session
  ): Promise<PublicUserResponseDto> {
    const userId = id === 'me' ? user.id : id;
    return this.gebruikerService.getById(userId);
  }

  @Public()
  @Post() // 👇 1
  async registerUser(
    @Body() registerDto: RegisterGebruikerRequestDto,
  ): Promise<LoginResponseDto> {
    const token = await this.authService.register(registerDto); // 👈 2
    return { token }; // 👈 3
  }
  // @Post()
  // @HttpCode(HttpStatus.CREATED)
  // createGebruiker(
  //   @Body() createGebruikerDto: CreateGebruikerRequestDto,
  // ): Promise<GebruikersResponseDto> {
  //   return this.gebruikerService.create(createGebruikerDto);
  // }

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
