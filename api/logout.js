import { COOKIE } from './_token.js';
export function GET(){
  return new Response(null, {status:302, headers:{location:'/', 'set-cookie':`${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`}});
}
