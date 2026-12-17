import { ApiProperty } from '@nestjs/swagger';

export class HealthDataDto {

    @ApiProperty({ example: 'ok' })
    status!: string;

    @ApiProperty({ example: 'API conectada' })
    message!: string;
}

export class HealthSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: HealthDataDto })
    data!: HealthDataDto;
}
