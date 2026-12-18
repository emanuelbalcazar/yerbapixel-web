import { ApiProperty } from '@nestjs/swagger';
import { ExperienceItemDto } from './experience-item.dto.js';

export class ExperienceListSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: [ExperienceItemDto] })
    data!: ExperienceItemDto[];
}
