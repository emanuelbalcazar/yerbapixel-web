import { ApiProperty } from '@nestjs/swagger';

/** Fila de site_settings. */
export class SettingDetailDto {

    @ApiProperty({ example: 'home.es' })
    key!: string;

    @ApiProperty({
        example: {
            hero: {
                title: 'YerbaPixel Games',
                subtitle: 'Arcade indie en el navegador',
            },
        },
    })
    value!: Record<string, unknown>;

    @ApiProperty({ type: String, format: 'date-time' })
    updatedAt!: Date;
}
