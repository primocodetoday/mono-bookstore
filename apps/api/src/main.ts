import 'reflect-metadata';

import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const config = app.get(ConfigService);
  app.enableCors({
    origin: config.get<string>('FRONT_HOST'),
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
  });
  app.setGlobalPrefix('api/v1');
  app.useStaticAssets(join(__dirname, '..', 'public', 'images', 'cover'), {
    prefix: '/static/cover',
  });
  await app.listen(config.get<string>('PORT') ?? 3000);
}

void bootstrap();
