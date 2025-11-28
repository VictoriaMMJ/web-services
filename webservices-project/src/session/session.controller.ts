import { Body, Controller, Post, UseInterceptors } from '@nestjs/common';
import { AuthService } from 'src/auth/auth.service';
import { LoginRequestDto, LoginResponseDto } from './session.dto';
import { Public } from 'src/auth/decorators/public.decorators';
import { AuthDelayInterceptor } from 'src/auth/interceptors/authDelay.interceptor';

@Controller('sessions')
export class SessionController {
  constructor(private readonly authService: AuthService) { }

  @UseInterceptors(AuthDelayInterceptor)
  @Public()
  @Post()
  async signIn(@Body() dto: LoginRequestDto): Promise<LoginResponseDto> {
    const token = await this.authService.login(dto);
    return { token };
  }
}
