import { ApiProperty } from '@nestjs/swagger';
import { IsObject } from 'class-validator';

export class UpdateSettingDto {

    @ApiProperty({
        example: {
            hero: {
                title: 'YerbaPixel Games',
                subtitle: 'Arcade indie en el navegador',
            },
        },
    })
    @IsObject()
    value!: Record<string, unknown>;
}
