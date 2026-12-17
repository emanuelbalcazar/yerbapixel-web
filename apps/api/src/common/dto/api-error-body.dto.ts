import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ApiErrorBodyDto {

    @ApiProperty({ example: 404 })
    statusCode!: number;

    @ApiProperty({
        oneOf: [{ type: 'string' }, { type: 'array', items: { type: 'string' } }],
        example: 'Game not found: pixel-runner',
    })
    message!: string | string[];

    @ApiPropertyOptional({ example: 'Not Found' })
    error?: string;

    @ApiPropertyOptional({ example: '/api/games/pixel-runner' })
    path?: string;

    @ApiPropertyOptional({ example: '2026-12-17T03:00:00.000Z' })
    timestamp?: string;
}
