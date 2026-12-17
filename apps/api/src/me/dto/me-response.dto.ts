import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class MeResponseDto {

    @ApiProperty({ format: 'uuid' })
    id!: string;

    @ApiProperty()
    username!: string;

    @ApiProperty()
    name!: string;

    @ApiPropertyOptional({ nullable: true })
    description!: string | null;

    @ApiPropertyOptional({ nullable: true })
    avatarUrl!: string | null;

    @ApiProperty({ enum: Role })
    role!: Role;

    @ApiPropertyOptional({ nullable: true })
    bannedAt!: Date | null;

    @ApiProperty()
    createdAt!: Date;

    @ApiProperty()
    updatedAt!: Date;

    @ApiPropertyOptional()
    email?: string;
}
