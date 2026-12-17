import { ApiProperty } from '@nestjs/swagger';
import { ApiErrorBodyDto } from './api-error-body.dto.js';

export class ApiErrorResponseDto {

    @ApiProperty({ example: false })
    success!: false;

    @ApiProperty({ type: ApiErrorBodyDto })
    error!: ApiErrorBodyDto;
}
