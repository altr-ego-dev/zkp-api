import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Enable CORS
  app.enableCors({
    origin: process.env.ALLOWED_ORIGIN ?? 'http://localhost:5173',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('ZKP Verification API')
    .setDescription(
      'Verification endpoints for zk-SNARK, zk-STARK, and plain data comparison',
    )
    .setVersion('0.1')
    .addTag('verify')
    .build();

  SwaggerModule.setup(
    '/',
    app,
    SwaggerModule.createDocument(app, swaggerConfig),
  );

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`\n`);
  console.log(`ZKP API running on http://localhost:${port}`);
  console.log(`Swagger docs at http://localhost:${port}/`);
}

bootstrap().catch((err) => {
  console.error(err);
  process.exit(1);
});
