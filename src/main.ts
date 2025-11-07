import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  // ✅ Habilitamos CORS directamente al crear la app
  const app = await NestFactory.create(AppModule, { cors: true });

  // Si quieres configurarlo más explícitamente (recomendado):
  app.enableCors({
    origin: 'http://localhost:5173', // frontend de React
    methods: 'GET,POST,PUT,DELETE,PATCH,OPTIONS',
    credentials: true,
  });

  // Prefijo global
  app.setGlobalPrefix('api/v1');

  // Validación global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Swagger (OpenAPI)
  const config = new DocumentBuilder()
    .setTitle('API Productos')
    .setDescription('Documentación y pruebas de la API de productos')
    .setVersion('1.0.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  // Puerto
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log('✅ Aplicación corriendo en: http://localhost:' + port);
  console.log('📘 Swagger UI:           http://localhost:' + port + '/docs');
}

bootstrap();
