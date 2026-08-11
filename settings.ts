import { prisma } from './prisma';
export async function getSettings(){const rows=await prisma.setting.findMany(); return Object.fromEntries(rows.map(r=>[r.key,r.value]));}
export const defaultSettings={STORE_NAME:'Nixora Shop',STORE_EMAIL:'rtbusiness3604@gmail.com',UPI_ID:'6389293604@slc',LOGO_URL:'https://ibb.co/ZR3psBHJ',PAYMENT_QR_URL:'https://ibb.co/gMsGtZV8',CURRENCY:'INR',DELIVERY_CHARGE:'0',FREE_DELIVERY_THRESHOLD:'0'};
