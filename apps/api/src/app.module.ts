import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AdminStatsModule } from './admin-stats/admin-stats.module.js';
import { AuthModule } from './auth/auth.module.js';
import { HealthModule } from './health/health.module.js';
import { MeModule } from './me/me.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ExperienceModule } from './experience/experience.module.js';
import { GamesModule } from './games/games.module.js';
import { PostsModule } from './posts/posts.module.js';
import { SettingsModule } from './settings/settings.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '.env',
        }),
        PrismaModule,
        AuthModule,
        HealthModule,
        GamesModule,
        PostsModule,
        SettingsModule,
        ExperienceModule,
        MeModule,
        UsersModule,
        AdminStatsModule,
    ],
})
export class AppModule {}

