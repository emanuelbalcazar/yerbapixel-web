import { ApiProperty } from '@nestjs/swagger';

export class DatabaseHealthDataDto {

    @ApiProperty({ example: 'ok', enum: ['ok', 'error'] })
    status!: 'ok' | 'error';

    @ApiProperty({ example: 'up', enum: ['up', 'down'] })
    database!: 'up' | 'down';

    @ApiProperty({ example: 'Base de datos conectada' })
    message!: string;
}

export class DatabaseHealthSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: DatabaseHealthDataDto })
    data!: DatabaseHealthDataDto;
}
