import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsArray,
    IsBoolean,
    IsInt,
    IsOptional,
    IsString,
    IsUrl,
    Min,
} from 'class-validator';

export class CreateGameDto {

    @ApiProperty({ example: 'pixel-runner' })
    @IsString()
    slug!: string;

    @ApiProperty({ example: 'Pixel Runner' })
    @IsString()
    title!: string;

    @ApiPropertyOptional({ example: 'Corré sin parar' })
    @IsOptional()
    @IsString()
    subtitle?: string;

    @ApiProperty({ example: 'Un endless runner pixel art.' })
    @IsString()
    description!: string;

    @ApiProperty({ example: 'https://cdn.example/cover.webp' })
    @IsString()
    @IsUrl()
    coverUrl!: string;

    @ApiPropertyOptional({ example: 'https://cdn.example/banner.webp' })
    @IsOptional()
    @IsString()
    @IsUrl()
    bannerUrl?: string;

    @ApiPropertyOptional({
        type: [String],
        example: ['https://cdn.example/shot1.webp'],
    })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    galleryUrls?: string[];

    @ApiPropertyOptional({
        type: [String],
        example: ['https://youtube.com/watch?v=dQw4w9WgXcQ'],
    })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    youtubeUrls?: string[];

    @ApiProperty({ example: 'https://cdn.example/embed' })
    @IsString()
    @IsUrl()
    gameEmbedUrl!: string;

    @ApiPropertyOptional({ type: [String], example: ['platformer', 'retro'] })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    tags?: string[];

    @ApiPropertyOptional({ example: false })
    @IsOptional()
    @IsBoolean()
    isPublished?: boolean;

    @ApiPropertyOptional({ example: 0 })
    @IsOptional()
    @IsInt()
    @Min(0)
    sortOrder?: number;
}
