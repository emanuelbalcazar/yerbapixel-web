import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from './health/health.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { GamesModule } from './games/games.module.js';
import { PostsModule } from './posts/posts.module.js';
import { SettingsModule } from './settings/settings.module.js';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '.env',
        }),
        PrismaModule,
        HealthModule,
        GamesModule,
        PostsModule,
        SettingsModule,
    ],
})
export class AppModule {}
