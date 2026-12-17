import { Global, Module } from '@nestjs/common';
import { AdminGuard } from './guards/admin.guard.js';
import { SupabaseAuthGuard } from './guards/supabase-auth.guard.js';
import { SupabaseService } from './supabase.service.js';

@Global()
@Module({
    providers: [SupabaseService, SupabaseAuthGuard, AdminGuard],
    exports: [SupabaseService, SupabaseAuthGuard, AdminGuard],
})
export class AuthModule {}
