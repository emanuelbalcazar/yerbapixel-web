import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsArray,
    IsBoolean,
    IsOptional,
    IsString,
    IsUrl,
    ValidateIf,
} from 'class-validator';

export class CreatePostDto {

    @ApiProperty({ example: 'my-first-post' })
    @IsString()
    slug!: string;

    @ApiProperty({ example: 'My First Post' })
    @IsString()
    title!: string;

    @ApiProperty({ example: 'This is my first post' })
    @IsString()
    summary!: string;

    @ApiProperty({ example: 'This is my first post' })
    @IsString()
    content!: string;

    @ApiPropertyOptional({
        nullable: true,
        example: 'https://example.com/my-first-post.jpg',
    })
    @IsOptional()
    @ValidateIf((_, value) => value != null && value !== '')
    @IsString()
    @IsUrl()
    coverUrl?: string | null;

    @ApiPropertyOptional({
        type: [String],
        example: ['https://youtube.com/watch?v=dQw4w9WgXcQ'],
    })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    youtubeUrls?: string[];

    @ApiPropertyOptional({ example: false, default: false })
    @IsOptional()
    @IsBoolean()
    isPublished?: boolean;
}
