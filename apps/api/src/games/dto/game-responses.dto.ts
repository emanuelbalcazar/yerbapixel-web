import { ApiProperty } from '@nestjs/swagger';
import { GameDetailDto, GameEmbedDto } from './game-detail.dto.js';

export class GamesPageDto {

    @ApiProperty({ type: [GameDetailDto] })
    items!: GameDetailDto[];

    @ApiProperty({ example: 1 })
    page!: number;

    @ApiProperty({ example: 9 })
    limit!: number;

    @ApiProperty({ example: 12 })
    total!: number;

    @ApiProperty({ example: 2 })
    totalPages!: number;
}

export class GamesListSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: GamesPageDto })
    data!: GamesPageDto;
}

export class GameDetailSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: GameDetailDto })
    data!: GameDetailDto;
}

export class GameEmbedSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: GameEmbedDto })
    data!: GameEmbedDto;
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
