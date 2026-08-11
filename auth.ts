import { cookies } from 'next/headers'; import { SignJWT, jwtVerify } from 'jose';
const secret=new TextEncoder().encode(process.env.JWT_SECRET||'dev-only-change-this-secret');
export async function createSession(adminId:string){const token=await new SignJWT({sub:adminId}).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('8h').sign(secret); (await cookies()).set('nixora_admin',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:60*60*8});}
export async function getSession(){try{const token=(await cookies()).get('nixora_admin')?.value;if(!token)return null; const {payload}=await jwtVerify(token,secret); return payload.sub||null;}catch{return null}}
export async function requireAdmin(){const id=await getSession();if(!id) throw new Error('UNAUTHORIZED');return id;}
export async function clearSession(){(await cookies()).delete('nixora_admin');}
