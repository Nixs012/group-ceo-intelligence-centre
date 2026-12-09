import { NextRequest, NextResponse } from 'next/server'

function redirectToLogin(request: NextRequest) {
  const loginUrl = new URL('/login', request.url)
  loginUrl.searchParams.set('returnTo', request.nextUrl.pathname)
  const response = NextResponse.redirect(loginUrl)
  response.cookies.set('gcic_session', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    expires: new Date(0),
    path: '/',
  })
  return response
}

export async function middleware(request: NextRequest) {
  const session = request.cookies.get('gcic_session')?.value

  if (!session) {
    return redirectToLogin(request)
  }

  const apiBaseUrl =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1'

  try {
    const response = await fetch(`${apiBaseUrl.replace(/\/$/, '')}/auth/me`, {
      headers: { cookie: request.headers.get('cookie') || '' },
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    })
    return response.ok ? NextResponse.next() : redirectToLogin(request)
  } catch {
    return redirectToLogin(request)
  }
}

export const config = {
  matcher: [
    '/',
    '/company-portfolio',
    '/financial-intelligence',
    '/revenue-intelligence',
    '/sales-management',
    '/customer-management',
    '/workforce-management',
    '/operations-management',
    '/strategic-planning',
    '/risk-management',
    '/reports-analytics',
    '/data-integrations',
    '/notifications',
    '/system-administration',
    '/account/password',
  ],
}
