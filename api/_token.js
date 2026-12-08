// A session token derived from the access code and a server-side secret, so changing either signs everyone out.
export async function sessionToken(){
  const code = process.env.ACCESS_CODE || '', secret = process.env.SESSION_SECRET || '';
  const data = new TextEncoder().encode(`formative:${code}:${secret}`);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
export const COOKIE = 'fm_session';
