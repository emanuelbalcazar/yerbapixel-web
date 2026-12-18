import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsArray,
    IsBoolean,
    IsInt,
    IsOptional,
    IsString,
    IsUrl,
    Min,
    ValidateIf,
} from 'class-validator';

/** Mínimo: slug, title, description. Media y embed son opcionales. */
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
    subtitle?: string | null;

    @ApiProperty({ example: 'Un endless runner pixel art.' })
    @IsString()
    description!: string;

    @ApiPropertyOptional({
        nullable: true,
        example: 'https://cdn.example/cover.webp',
    })
    @IsOptional()
    @ValidateIf((_, value) => value != null && value !== '')
    @IsString()
    @IsUrl()
    coverUrl?: string | null;

    @ApiPropertyOptional({
        nullable: true,
        example: 'https://cdn.example/banner.webp',
    })
    @IsOptional()
    @ValidateIf((_, value) => value != null && value !== '')
    @IsString()
    @IsUrl()
    bannerUrl?: string | null;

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

    @ApiPropertyOptional({
        nullable: true,
        example: 'https://cdn.example/embed',
    })
    @IsOptional()
    @ValidateIf((_, value) => value != null && value !== '')
    @IsString()
    @IsUrl()
    gameEmbedUrl?: string | null;

    @ApiPropertyOptional({ type: [String], example: ['platformer', 'retro'] })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    tags?: string[];

    @ApiPropertyOptional({ example: false, default: false })
    @IsOptional()
    @IsBoolean()
    isPublished?: boolean;

    @ApiPropertyOptional({ example: 0 })
    @IsOptional()
    @IsInt()
    @Min(0)
    sortOrder?: number;
}
