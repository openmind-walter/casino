import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
 app.enableCors({
    //origin: ['http://localhost:4200','http://localhost:4202','https://dev-casino.freedemokit.com','dev-casino-cp.sadmincontrol.com'], // allowed origins
    origin:'*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,               
      forbidNonWhitelisted: false,  
      transform: true,          
      transformOptions: {
        enableImplicitConversion: true, 
      },             
      exceptionFactory: (errors) => {
        return new BadRequestException({
          code: 'VALIDATION_ERROR',
          message: 'The request could not be processed due to validation error.',
        });
      },
    }),
  );

  const port = process.env.SERVER_PORT ?? 3000;
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
}

bootstrap();
