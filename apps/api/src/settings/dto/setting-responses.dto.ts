import { ApiProperty } from '@nestjs/swagger';
import { SettingDetailDto } from './setting-detail.dto.js';

export class SettingsListSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: [SettingDetailDto] })
    data!: SettingDetailDto[];
}

export class SettingDetailSuccessDto {

    @ApiProperty({ example: true })
    success!: true;

    @ApiProperty({ type: SettingDetailDto })
    data!: SettingDetailDto;
}
