import { ApiProperty } from '@nestjs/swagger';

export class AdminTopGameDto {

    @ApiProperty()
    slug!: string;

    @ApiProperty()
    title!: string;

    @ApiProperty()
    views!: number;
}

export class AdminStatsDto {

    @ApiProperty()
    gamesPublished!: number;

    @ApiProperty()
    gamesDraft!: number;

    @ApiProperty()
    postsPublished!: number;

    @ApiProperty()
    postsDraft!: number;

    @ApiProperty()
    usersTotal!: number;

    @ApiProperty()
    usersBanned!: number;

    @ApiProperty()
    viewsTotal!: number;

    @ApiProperty({ type: [AdminTopGameDto] })
    topGames!: AdminTopGameDto[];
}
