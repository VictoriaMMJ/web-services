import { Module } from '@nestjs/common';
import { GebruikerController } from './gebruiker.controller';
import { GebruikerService } from './gebruiker.service';
import { DrizzleModule } from 'src/drizzle/drizzle.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [DrizzleModule, AuthModule],
  controllers: [GebruikerController],
  providers: [GebruikerService],
  exports: [GebruikerService],
})
export class GebruikerModule { }
