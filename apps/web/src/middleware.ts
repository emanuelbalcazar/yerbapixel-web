import { NextResponse, type NextRequest } from 'next/server';
import { getMeStatus } from '@/lib/auth-api';
import { updateSession } from '@/lib/supabase/middleware';

/**
 * Solo sesión Auth + chequeos vía Nest (/api/me).
 * No consulta tablas (profiles) desde el edge.
 */
export async function middleware(request: NextRequest) {
  const { supabase, user, supabaseResponse } = await updateSession(request);
  const path = request.nextUrl.pathname;

  if (!user) {
    const login = new URL('/login', request.url);
    login.searchParams.set('next', path);
    return NextResponse.redirect(login);
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();
  const token = session?.access_token;
  if (!token) {
    const login = new URL('/login', request.url);
    login.searchParams.set('next', path);
    return NextResponse.redirect(login);
  }

  const status = await getMeStatus(token);

  if (!status.ok) {
    if (status.reason === 'banned') {
      await supabase.auth.signOut();
      return NextResponse.redirect(new URL('/login?banned=1', request.url));
    }
    const login = new URL('/login', request.url);
    login.searchParams.set('next', path);
    return NextResponse.redirect(login);
  }

  // v1: solo admin usa sesión (perfil + panel).
  if (status.me.role !== 'admin') {
    await supabase.auth.signOut();
    return NextResponse.redirect(new URL('/login?next=/admin', request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: ['/admin/:path*', '/perfil'],
};
