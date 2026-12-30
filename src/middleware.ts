import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { LEGACY_REDIRECTS } from '@/content/site';

const REDIRECTS = new Map(LEGACY_REDIRECTS.map((r) => [r.source, r]));

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Exact-match legacy .html redirects (permanent).
  const rule = REDIRECTS.get(pathname);
  if (rule) {
    return NextResponse.redirect(new URL(rule.destination, request.url), rule.permanent ? 308 : 307);
  }

  // Catch any other legacy .html request: strip .html and redirect to same path.
  if (pathname.endsWith('.html')) {
    const dest = pathname.replace(/\.html$/i, '');
    return NextResponse.redirect(new URL(dest, request.url), 308);
  }

  return NextResponse.next();
}

export const config = {
  // Run on legacy .html paths too, but skip static assets/api.
  matcher: ['/((?!_next|api|_vercel|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js|map|txt|xml|json|woff2?|ttf)).*)'],
};
