import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ApiExceptionFilter } from './common/filters/api-exception.filter.js';
import { ApiResponseInterceptor } from './common/interceptors/api-response.interceptor.js';
import { AppModule } from './app.module.js';

async function bootstrap(): Promise<void> {
    const app = await NestFactory.create(AppModule);

    const corsOrigins = (process.env.CORS_ORIGIN ?? '')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean);

    app.enableCors({
        // Sin CORS_ORIGIN (local): refleja cualquier origen. En Render, listá la URL de Vercel.
        origin: corsOrigins.length > 0 ? corsOrigins : true,
        credentials: true,
    });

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
                'Formato: `{ success: true, data }` o `{ success: false, error }`.\n\n' +
                '**JWT en Swagger:** `POST /api/auth/login` → copiá `data.accessToken` → ' +
                'Authorize (candado) → esquema **supabase-jwt** → pegá el token (sin `Bearer `).',
        )
        .setVersion('v1')
        .addBearerAuth(
            {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description:
                    'Access token de Supabase. Obtenelo con POST /api/auth/login y pegalo acá.',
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
