import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/** Ficha completa GET /games/:slug. */
export class GameDetailDto {

    @ApiProperty({ format: 'uuid' })
    id!: string;

    @ApiProperty({ example: 'pixel-runner' })
    slug!: string;

    @ApiProperty({ example: 'Pixel Runner' })
    title!: string;

    @ApiPropertyOptional({ example: 'Corré sin parar', nullable: true })
    subtitle!: string | null;

    @ApiProperty({ example: 'Un endless runner pixel art.' })
    description!: string;

    @ApiPropertyOptional({ nullable: true, example: 'https://…/cover.webp' })
    coverUrl!: string | null;

    @ApiPropertyOptional({ example: 'https://…/banner.webp', nullable: true })
    bannerUrl!: string | null;

    @ApiProperty({ type: [String], example: ['https://…/shot1.webp'] })
    galleryUrls!: string[];

    @ApiProperty({ type: [String], example: ['https://youtube.com/watch?v=…'] })
    youtubeUrls!: string[];

    @ApiPropertyOptional({ nullable: true, example: 'https://…/embed' })
    gameEmbedUrl!: string | null;

    @ApiProperty({ type: [String], example: ['platformer', 'retro'] })
    tags!: string[];

    @ApiProperty({ example: true })
    isPublished!: boolean;

    @ApiProperty({ example: 0 })
    sortOrder!: number;

    @ApiProperty({ type: String, format: 'date-time' })
    createdAt!: Date;

    @ApiProperty({ type: String, format: 'date-time' })
    updatedAt!: Date;
}

/** GET /games/:slug/embed — URL pública para abrir el juego. */
export class GameEmbedDto {

    @ApiProperty({ example: 'el-ultimo-juramento' })
    slug!: string;

    @ApiPropertyOptional({
        nullable: true,
        example: 'https://itch.io/embed-upload/21693809?color=414141',
    })
    gameEmbedUrl!: string | null;
}
