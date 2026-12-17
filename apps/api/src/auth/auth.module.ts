import { Global, Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AdminGuard } from './guards/admin.guard.js';
import { SupabaseAuthGuard } from './guards/supabase-auth.guard.js';
import { SupabaseService } from './supabase.service.js';

@Global()
@Module({
    controllers: [AuthController],
    providers: [SupabaseService, SupabaseAuthGuard, AdminGuard],
    exports: [SupabaseService, SupabaseAuthGuard, AdminGuard],
})
export class AuthModule {}

