import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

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

  const config = new DocumentBuilder()
    .setTitle('ZKP Verification API')
    .setDescription(
      'Verification endpoints for zk-SNARK, zk-STARK, and plain data comparison',
    )
    .setVersion('0.1')
    .addTag('verify')
    .build();

  app.useStaticAssets(
    join(process.cwd(), 'node_modules', 'swagger-ui-express', 'static'),
    { prefix: '/swagger-static' },
  );

  SwaggerModule.setup('/', app, SwaggerModule.createDocument(app, config), {
    customJs: [
      '/swagger-static/swagger-ui-bundle.js',
      '/swagger-static/swagger-ui-standalone-preset.js',
    ],
    customCssUrl: '/swagger-static/swagger-ui.css',
  });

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
