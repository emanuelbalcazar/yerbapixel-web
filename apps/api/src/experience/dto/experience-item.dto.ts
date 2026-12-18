import { ApiProperty } from '@nestjs/swagger';

/** Fila de experience_items. */
export class ExperienceItemDto {

    @ApiProperty({ format: 'uuid' })
    id!: string;

    @ApiProperty({ example: 'Primer juego — El Último Juramento' })
    roleTitle!: string;

    @ApiProperty({ example: 'YerbaPixel Games' })
    companyOrProject!: string;

    @ApiProperty({ example: 'Sep 2026–hoy' })
    period!: string;

    @ApiProperty({ example: 'Primer cartucho en Godot 4.' })
    description!: string;

    @ApiProperty({ type: [String], example: ['Godot', 'Pixel'] })
    tags!: string[];

    @ApiProperty({ example: 'experience', description: 'experience | skill' })
    category!: string;

    @ApiProperty({ example: 0 })
    sortOrder!: number;
}
