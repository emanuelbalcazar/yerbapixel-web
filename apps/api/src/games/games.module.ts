import { Module } from '@nestjs/common';
import { AdminGamesController } from './admin-games.controller.js';
import { GamesController } from './games.controller.js';
import { GamesService } from './games.service.js';

@Module({
    controllers: [GamesController, AdminGamesController],
    providers: [GamesService],
})
export class GamesModule {}
