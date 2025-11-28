import { Module } from '@nestjs/common';
import { LocatieController } from './locatie.controller';
import { DrizzleModule } from 'src/drizzle/drizzle.module';
import { LocatieService } from './locatie.service';

@Module({
  imports: [DrizzleModule],
  controllers: [LocatieController],
  providers: [LocatieService],
  exports: [LocatieService]
})
export class LocatieModule {}
