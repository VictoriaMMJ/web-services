import { Module } from '@nestjs/common';
import { GebruikerController } from './gebruiker.controller';
import { GebruikerService } from './gebruiker.service';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { AuthModule } from '../auth/auth.module';
import { PersonageModule } from '../personage/personage.module';
import { VerhaalModule } from '../verhaal/verhaal.module';

@Module({
  imports: [DrizzleModule, AuthModule, PersonageModule, VerhaalModule],
  controllers: [GebruikerController],
  providers: [GebruikerService],
  exports: [GebruikerService],
})
export class GebruikerModule { }
