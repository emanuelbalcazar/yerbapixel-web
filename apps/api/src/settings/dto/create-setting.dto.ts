import { ApiProperty } from '@nestjs/swagger';
import { IsObject, IsString } from 'class-validator';

export class CreateSettingDto {

    @ApiProperty({ example: 'home.es' })
    @IsString()
    key!: string;

    @ApiProperty({
        example: {
            hero: {
                title: 'YerbaPixel Games',
                subtitle: 'Arcade indie en el navegador',
            },
            featuredGameSlugs: ['pixel-runner'],
            latestPostsLimit: 3,
        },
    })
    @IsObject()
    value!: Record<string, unknown>;
}
