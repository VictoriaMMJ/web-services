import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthController } from './health/health.controller';
import { GebruikerModule } from './gebruiker/gebruiker.module';
import { ConfigModule } from '@nestjs/config';
import { DrizzleModule } from './drizzle/drizzle.module';
import { PersonageModule } from './personage/personage.module';
import { PostModule } from './post/post.module';
import configuration from './config/configuration';

@Module({
  imports: [
    GebruikerModule,
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
    }),
    DrizzleModule,
    PersonageModule,
    PostModule,
  ],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule { }
