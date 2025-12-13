import { Module } from '@nestjs/common';
import { VerhaalController } from './verhaal.controller';
import { VerhaalService } from './verhaal.service';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { PersonageModule } from '../personage/personage.module';
import { LocatieModule } from '../locatie/locatie.module';

@Module({
  imports:[DrizzleModule, LocatieModule, PersonageModule],
  controllers: [VerhaalController],
  exports: [VerhaalService],
  providers: [VerhaalService],
})
export class VerhaalModule {}
