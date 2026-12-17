import { ApiProperty } from '@nestjs/swagger';
import { GameDetailDto } from './game-detail.dto.js';
import { GameListItemDto } from './game-list-item.dto.js';

export class GamesListSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: [GameListItemDto] })
    data!: GameListItemDto[];
}

export class GameDetailSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: GameDetailDto })
    data!: GameDetailDto;
}

export class GameStubSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({
        example: 'This action updates a #uuid game',
        description: 'Stub temporal hasta el CRUD admin',
    })
    data!: string;
}
