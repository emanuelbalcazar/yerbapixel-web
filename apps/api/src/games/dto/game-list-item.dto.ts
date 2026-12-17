import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/** Fila del listado público GET /games. */
export class GameListItemDto {

    @ApiProperty({ format: 'uuid' })
    id!: string;

    @ApiProperty({ example: 'pixel-runner' })
    slug!: string;

    @ApiProperty({ example: 'Pixel Runner' })
    title!: string;

    @ApiPropertyOptional({ example: 'Corré sin parar', nullable: true })
    subtitle!: string | null;

    @ApiProperty({ example: 'https://…/cover.webp' })
    coverUrl!: string;

    @ApiProperty({ type: [String], example: ['platformer', 'retro'] })
    tags!: string[];

    @ApiProperty({ example: 0 })
    sortOrder!: number;

    @ApiProperty({ type: String, format: 'date-time' })
    createdAt!: Date;
}
