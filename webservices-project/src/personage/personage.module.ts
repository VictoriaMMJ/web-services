import { Module } from '@nestjs/common';
import { PersonageController } from './personage.controller';
import { PersonageService } from './personage.service';
import { DrizzleModule } from 'src/drizzle/drizzle.module';

@Module({
  imports: [DrizzleModule],
  controllers: [PersonageController],
  providers: [PersonageService],
  exports: [PersonageService],
})
export class PersonageModule { }
