import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {

    @ApiProperty({ example: 'admin@yerbapixel.com' })
    @IsEmail()
    email!: string;

    @ApiProperty({ example: 'secreto123', minLength: 6 })
    @IsString()
    @MinLength(6)
    password!: string;
}

export class LoginResponseDto {

    @ApiProperty({ description: 'JWT para Authorize → supabase-jwt' })
    accessToken!: string;

    @ApiProperty({ example: 'bearer' })
    tokenType!: string;

    @ApiProperty({ description: 'Unix seconds; opcional' })
    expiresAt!: number | null;
}
