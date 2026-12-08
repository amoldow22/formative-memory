import { sessionToken, COOKIE } from './_token.js';

const sleep = ms => new Promise(r => setTimeout(r, ms));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

export async function POST(request){
  let code = '';
  try { const body = await request.json(); code = String(body.code || '').replace(/\D/g, '').slice(0, 12); } catch {}
  await sleep(450); // slows guessing
  const expected = process.env.ACCESS_CODE || '';
  if (!expected || !same(code, expected)) return new Response(JSON.stringify({ok:false}), {status:401, headers:{'content-type':'application/json','cache-control':'no-store'}});
  const token = await sessionToken();
  return new Response(JSON.stringify({ok:true}), {status:200, headers:{
    'content-type':'application/json', 'cache-control':'no-store',
    'set-cookie':`${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${60*60*24*14}`
  }});
}
export function GET(){ return new Response('Method not allowed', {status:405}); }
