import { ApiProperty } from '@nestjs/swagger';
import { PostDetailDto } from './post-detail.dto.js';

export class PostsPageDto {

    @ApiProperty({ type: [PostDetailDto] })
    items!: PostDetailDto[];

    @ApiProperty({ example: 1 })
    page!: number;

    @ApiProperty({ example: 9 })
    limit!: number;

    @ApiProperty({ example: 24 })
    total!: number;

    @ApiProperty({ example: 3 })
    totalPages!: number;
}

export class PostsListSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: PostsPageDto })
    data!: PostsPageDto;
}

export class PostDetailSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: PostDetailDto })
    data!: PostDetailDto;
}
