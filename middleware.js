import { sessionToken, COOKIE } from './api/_token.js';

export const config = { matcher: ['/', '/memory', '/memory/:path*'] };

export default async function middleware(request){
  const url = new URL(request.url);
  const cookie = request.headers.get('cookie') || '';
  const m = cookie.match(new RegExp('(?:^|;\\s*)' + COOKIE + '=([a-f0-9]{64})'));
  const ok = !!m && m[1] === await sessionToken();
  if (url.pathname === '/') {
    // already signed in: go straight to the presentation
    if (ok) return new Response(null, {status:302, headers:{location:new URL('/memory/', request.url).toString(), 'cache-control':'no-store'}});
    return new Response(null, {headers:{'x-middleware-next':'1'}});
  }
  if (ok) return new Response(null, {headers:{'x-middleware-next':'1'}});
  return new Response(null, {status:302, headers:{location:new URL('/', request.url).toString(), 'cache-control':'no-store'}});
}
