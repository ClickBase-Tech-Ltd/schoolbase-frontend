import { NextRequest, NextResponse } from 'next/server';
import { getBackendUrl } from '@/lib/backend-url';

const SESSION_COOKIE_NAME = 'schoolbase_session';
const LEGACY_SESSION_COOKIE_NAMES = ['schoolbase_staff', 'staff_session', 'schoolbase_parent'];

function getSessionCookieOptions() {
  const isProduction = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' as const : 'lax' as const,
    path: '/',
    ...(isProduction ? { domain: '.schoolbase.live' } : {}),
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const schoolId = typeof body?.schoolId === 'string' ? body.schoolId.trim() : '';
    if (!schoolId) {
      return NextResponse.json({ error: 'A school ID is required.' }, { status: 400 });
    }

    const backendUrl = getBackendUrl();
    const handoffResponse = await fetch(`${backendUrl}/country-admin/api/impersonate`, {
      method: 'POST',
      headers: {
        Cookie: request.headers.get('cookie') || '',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ schoolId }),
      cache: 'no-store',
    });
    const handoff = await handoffResponse.json().catch(() => ({}));
    if (!handoffResponse.ok) {
      return NextResponse.json(handoff, { status: handoffResponse.status });
    }

    if (typeof handoff.token !== 'string' || !handoff.token || handoff.schoolId !== schoolId) {
      return NextResponse.json({ error: 'Impersonation handoff response was invalid.' }, { status: 502 });
    }

    const exchangeResponse = await fetch(`${backendUrl}/api/admin/impersonate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: handoff.token }),
      cache: 'no-store',
    });
    const exchange = await exchangeResponse.json().catch(() => ({}));
    if (
      !exchangeResponse.ok
      || exchange.success !== true
      || typeof exchange.token !== 'string'
      || exchange.schoolId !== schoolId
    ) {
      return NextResponse.json(
        { error: exchange.error || exchange.message || 'Impersonation session exchange failed.' },
        { status: exchangeResponse.ok ? 502 : exchangeResponse.status },
      );
    }

    const verificationResponse = await fetch(`${backendUrl}/api/auth/verify`, {
      method: 'GET',
      headers: { Cookie: `${SESSION_COOKIE_NAME}=${exchange.token}` },
      cache: 'no-store',
    });
    const verification = await verificationResponse.json().catch(() => ({}));
    const verifiedSession = verification.session || verification.user;
    if (
      !verificationResponse.ok
      || verification.authenticated !== true
      || verifiedSession?.role !== 'SCHOOL_ADMIN'
      || verifiedSession?.schoolId !== schoolId
      || verifiedSession?.sessionPurpose !== 'SCHOOL_IMPERSONATION'
      || verifiedSession?.impersonatedByRole !== 'COUNTRY_REP'
    ) {
      return NextResponse.json(
        { error: 'The backend rejected the country-admin school session.' },
        { status: 502 },
      );
    }

    const response = NextResponse.json({
      success: true,
      schoolId,
      redirectUrl: '/admin',
    });
    const cookieOptions = getSessionCookieOptions();
    for (const legacyCookieName of LEGACY_SESSION_COOKIE_NAMES) {
      response.cookies.set(legacyCookieName, '', { ...cookieOptions, maxAge: 0 });
    }
    response.cookies.set(SESSION_COOKIE_NAME, exchange.token, {
      ...cookieOptions,
      maxAge: 60 * 60,
    });

    return response;
  } catch (error) {
    console.error('[country-admin impersonate] Failed:', error);
    return NextResponse.json(
      { error: 'Impersonation could not be started.' },
      { status: 500 },
    );
  }
}
