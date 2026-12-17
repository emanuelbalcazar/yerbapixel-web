import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsDate, IsOptional, IsString, IsUrl } from 'class-validator';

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

    @ApiProperty({ example: 'https://example.com/my-first-post.jpg' })
    @IsString()
    @IsUrl()
    coverUrl!: string;

    @ApiPropertyOptional({ example: false, default: false })
    @IsOptional()
    @IsBoolean()
    isPublished?: boolean;

    @ApiPropertyOptional({ example: new Date() })
    @IsOptional()
    @IsDate()
    publishedAt?: Date;
}
