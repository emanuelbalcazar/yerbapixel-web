import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ApiExceptionFilter } from './common/filters/api-exception.filter.js';
import { ApiResponseInterceptor } from './common/interceptors/api-response.interceptor.js';
import { AppModule } from './app.module.js';

async function bootstrap(): Promise<void> {
    const app = await NestFactory.create(AppModule);

    app.setGlobalPrefix('api');
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        }),
    );
    app.useGlobalInterceptors(new ApiResponseInterceptor());
    app.useGlobalFilters(new ApiExceptionFilter());

    const swaggerConfig = new DocumentBuilder()
        .setTitle('YerbaPixel Games API')
        .setDescription(
            'API del portal indie: juegos, logros, blog, ratings y admin.\n\n' +
                'Formato: `{ success: true, data }` o `{ success: false, error }`.',
        )
        .setVersion('0.1.0')
        .addBearerAuth(
            {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: 'JWT de Supabase Auth',
            },
            'supabase-jwt',
        )
        .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('docs', app, document);

    const port = process.env.PORT ?? '3001';
    await app.listen(port);
    console.log(`API http://localhost:${port}/api`);
    console.log(`Swagger http://localhost:${port}/docs`);
}

await bootstrap();
