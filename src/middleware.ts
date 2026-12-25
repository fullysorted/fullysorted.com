import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifySessionTokenEdge } from '@/lib/session-token-edge';

const ADMIN_COOKIE = 'fs_admin';

// Only enable Clerk middleware when keys are configured
const clerkEnabled = !!(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
  process.env.CLERK_SECRET_KEY
);

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── Admin protection ────────────────────────────────────
  // Protect all /admin/* EXCEPT the login page itself
  if (pathname.startsWith('/admin') && pathname !== '/admin') {
    const cookie = request.cookies.get(ADMIN_COOKIE);
    // Trimmed, matching /api/admin/auth and lib/session-token.ts. An ADMIN_SECRET
    // stored with a trailing newline would otherwise never verify the session
    // the login route just signed, and every admin page would bounce back to /admin.
    // ADMIN_SECRET_2 is the optional second admin password (lib/session-token.ts).
    const adminSecrets = [process.env.ADMIN_SECRET, process.env.ADMIN_SECRET_2]
      .map((s) => s?.trim())
      .filter((s): s is string => !!s);

    let signedIn = false;
    for (const s of adminSecrets) {
      if (await verifySessionTokenEdge(cookie?.value, 'admin', s)) signedIn = true;
    }

    if (!signedIn) {
      const loginUrl = new URL('/admin', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // ── Clerk (optional, for seller auth) ───────────────────
  if (!clerkEnabled) {
    return NextResponse.next();
  }

  const { clerkMiddleware, createRouteMatcher } = await import('@clerk/nextjs/server');

  // /sell is intentionally PUBLIC: anonymous visitors can browse the
  // landing page and start a listing. The /api/checkout flow captures
  // payment + email at the moment of submission. Protecting /sell at the
  // middleware level breaks paid ad traffic by 404'ing signed-out users.
  const isProtectedRoute = createRouteMatcher([
    '/dashboard(.*)',
    '/account(.*)',
  ]);

  const handler = clerkMiddleware(async (auth, req) => {
    if (isProtectedRoute(req)) {
      await auth.protect();
    }
  });

  return handler(request, {} as any);
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
