import { Controller, Get } from '@nestjs/common';
import { Public } from 'src/auth/decorators/public.decorators';

@Controller('health')
export class HealthController {
  @Public()
  @Get('ping')
  ping(): string {
    return 'pong';
  }
}
