import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const secret = new TextEncoder().encode(
  process.env.NEXTAUTH_SECRET || 'fallback-secret-key'
)

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Pages publiques
  if (pathname === '/login' || pathname === '/') {
    return NextResponse.next()
  }

  const token = request.cookies.get('session')?.value

  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  try {
    const { payload } = await jwtVerify(token, secret)
    const user = payload.user as any

    // Forcer le changement de mot de passe si first_login=true
    if (user.first_login && pathname !== '/first-login') {
      return NextResponse.redirect(new URL('/first-login', request.url))
    }

    // Empêcher l''accès à first-login si déjà changé
    if (!user.first_login && pathname === '/first-login') {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    // Vérifier les permissions par rôle
    if (pathname.startsWith('/admin') && user.role_nom !== 'Administrateur') {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    return NextResponse.next()
  } catch (error) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|uploads).*)',
  ],
}