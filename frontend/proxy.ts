import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// The tool's pages live under app/[lang]. English addresses have no language
// prefix, so "/discover/0910" is served by app/[lang] with lang "en" (a
// rewrite: the address in the browser stays the same); Dari addresses start
// with "/fa". An explicit "/en/..." is sent to the unprefixed address, so each
// English page has one address.

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  if (pathname === '/fa' || pathname.startsWith('/fa/')) return NextResponse.next()

  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(3) || '/'
    return NextResponse.redirect(url)
  }

  const url = request.nextUrl.clone()
  url.pathname = `/en${pathname === '/' ? '' : pathname}`
  url.search = search
  return NextResponse.rewrite(url)
}

export const config = {
  // Not the API, the health check, Next's own files or files in public/
  // (anything with a dot, e.g. /images/banner-port.jpg, /favicon.ico)
  matcher: ['/((?!api/|health$|_next/|.*\\..*).*)'],
}
