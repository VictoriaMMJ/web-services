import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthController } from './health/health.controller';
import { GebruikerModule } from './gebruiker/gebruiker.module';
import { ConfigModule } from '@nestjs/config';
import { DrizzleModule } from './drizzle/drizzle.module';
import { PersonageModule } from './personage/personage.module';
import { PostModule } from './post/post.module';
import configuration from './config/configuration';
import { LoggerMiddleware } from './lib/logger.middleware';
import { AuthModule } from './auth/auth.module';
import { SessionModule } from './session/session.module';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './auth/guards/auth.guard';
import { LocatieModule } from './locatie/locatie.module';
import { VerhaalModule } from './verhaal/verhaal.module';
import { RolesGuard } from './auth/guards/roles.guard';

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
    AuthModule,
    SessionModule,
    LocatieModule,
    VerhaalModule,
  ],
  controllers: [AppController, HealthController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard, // 👈
    },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // 👈 1
    consumer.apply(LoggerMiddleware).forRoutes('*path'); // 👈 2
  }
}
