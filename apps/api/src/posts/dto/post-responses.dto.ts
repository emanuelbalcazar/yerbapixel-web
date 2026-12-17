import { ApiProperty } from '@nestjs/swagger';
import { PostDetailDto } from './post-detail.dto.js';

export class PostsListSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: [PostDetailDto] })
    data!: PostDetailDto[];
}

export class PostDetailSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: PostDetailDto })
    data!: PostDetailDto;
}
