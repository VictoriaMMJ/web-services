import { Module } from '@nestjs/common';
import { PersonageController } from './personage.controller';
import { PersonageService } from './personage.service';
import { RelatieService } from './relatie.service';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { PostModule } from '../post/post.module';
import { UploadModule } from '../upload/upload.module';

@Module({
  imports: [DrizzleModule, PostModule, UploadModule],
  controllers: [PersonageController],
  providers: [PersonageService, RelatieService],
  exports: [PersonageService, RelatieService],
})
export class PersonageModule {}
