import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Más adelante: sesión Supabase + guard de /admin/* y /perfil.
 * Hoy deja pasar; las rutas ya existen como stub.
 */
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/perfil"],
};
