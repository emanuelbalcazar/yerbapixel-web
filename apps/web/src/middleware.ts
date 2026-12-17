import { NextResponse } from 'next/server';

/**
 * Más adelante: sesión Supabase + guard de /admin/* y /perfil.
 * Hoy deja pasar; las rutas ya existen como stub.
 */
export function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/perfil'],
};
