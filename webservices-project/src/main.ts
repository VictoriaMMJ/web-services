import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ServerConfig, CorsConfig, LogConfig } from './config/configuration';
import {
  BadRequestException,
  ValidationError,
  ValidationPipe,
  Logger,
} from '@nestjs/common';
import CustomLogger from './core/customLogger';
import { HttpExceptionFilter } from './lib/http-exception.filter';
import { DrizzleQueryErrorFilter } from './drizzle/drizzle-query-error.filter';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import helmet from 'helmet';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: process.env.LOG_DISABLED === 'true' ? false : undefined,
  });
  app.setGlobalPrefix('api'); // 👈

  const config = app.get(ConfigService<ServerConfig>);
  const port = config.get<number>('port')!;
  const cors = config.get<CorsConfig>('cors')!;
  const log = config.get<LogConfig>('log')!;

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: true,
      transform: true,
      exceptionFactory: (errors: ValidationError[] = []) => {
        const formattedErrors = errors.reduce(
          (acc, err) => {
            acc[err.property] = Object.values(err.constraints || {});
            return acc;
          },
          {} as Record<string, string[]>,
        );

        return new BadRequestException({
          details: { body: formattedErrors },
        });
      },
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalFilters(new DrizzleQueryErrorFilter());
  app.use(helmet());
  app.enableCors({
    origin: cors.origins,
    maxAge: cors.maxAge,
  });
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  }); // kan mss wegggehaald worden? met behulp van uploads/personages kan ik toch alle foto's in de frontend opvragen
  if (!log.disabled) {
    app.useLogger(
      new CustomLogger({
        logLevels: log.levels,
      }),
    );
  }
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Project Web Services') // 👈 3
    .setDescription('The Project api') // 👈 4
    .setVersion('1.0') // 👈 5
    .addBearerAuth() // 👈 6
    .build(); // 👈 7

  // 👇 8
  const document = SwaggerModule.createDocument(app, swaggerConfig);

  // 👇 9
  SwaggerModule.setup('docs', app, document);

  await app.listen(port, () => {
    new Logger().log('Dit werkt');
  });
  //await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
