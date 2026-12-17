import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength, ValidateIf } from 'class-validator';

/** v1: solo bio y avatar; nombre/apodo no se editan desde /me. */
export class UpdateMeDto {

    @ApiPropertyOptional({ example: 'Dev indie de Argentina.', nullable: true })
    @IsOptional()
    @ValidateIf((_, value) => value !== null)
    @IsString()
    @MaxLength(2000)
    description?: string | null;

    @ApiPropertyOptional({
        example: 'https://xxx.supabase.co/storage/v1/object/public/avatars/uid/avatar.webp',
        nullable: true,
    })
    @IsOptional()
    @ValidateIf((_, value) => value !== null)
    @IsString()
    @MaxLength(2048)
    avatarUrl?: string | null;
}
