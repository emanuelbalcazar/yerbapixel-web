import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/** Ficha completa GET /posts/:slug. */
export class PostDetailDto {

    @ApiProperty({ format: 'uuid' })
    id!: string;

    @ApiProperty({ example: 'mi-primer-post' })
    slug!: string;

    @ApiProperty({ example: 'Mi primer post' })
    title!: string;

    @ApiProperty({ example: 'Resumen corto del post' })
    summary!: string;

    @ApiProperty({ example: 'Contenido en Markdown del post.' })
    content!: string;

    @ApiPropertyOptional({ nullable: true, example: 'https://…/cover.webp' })
    coverUrl!: string | null;

    @ApiProperty({
        type: [String],
        example: ['https://youtube.com/watch?v=dQw4w9WgXcQ'],
    })
    youtubeUrls!: string[];

    @ApiProperty({ example: true })
    isPublished!: boolean;

    @ApiProperty({ type: String, format: 'date-time' })
    publishedAt!: Date;

    @ApiProperty({ type: String, format: 'date-time' })
    createdAt!: Date;

    @ApiProperty({ type: String, format: 'date-time' })
    updatedAt!: Date;
}
