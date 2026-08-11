import { PrismaClient } from '@prisma/client'; import bcrypt from 'bcryptjs';
const prisma=new PrismaClient();
async function main(){
 const email=process.env.ADMIN_EMAIL||'rtbusiness3604@gmail.com'; const password=process.env.ADMIN_PASSWORD;
 if(!password) throw new Error('ADMIN_PASSWORD is required for seeding');
 const passwordHash=await bcrypt.hash(password,12); await prisma.admin.upsert({where:{email},update:{passwordHash},create:{email,passwordHash}});
 const settings={STORE_NAME:process.env.STORE_NAME||'Nixora Shop',STORE_EMAIL:process.env.STORE_EMAIL||'rtbusiness3604@gmail.com',UPI_ID:process.env.UPI_ID||'6389293604@slc',LOGO_URL:process.env.LOGO_URL||'https://ibb.co/ZR3psBHJ',PAYMENT_QR_URL:process.env.PAYMENT_QR_URL||'https://ibb.co/gMsGtZV8',CURRENCY:process.env.CURRENCY||'INR',DELIVERY_CHARGE:process.env.DELIVERY_CHARGE||'0',FREE_DELIVERY_THRESHOLD:process.env.FREE_DELIVERY_THRESHOLD||'0'};
 for(const [key,value] of Object.entries(settings)) await prisma.setting.upsert({where:{key},update:{value},create:{key,value}});
 const cat=await prisma.category.upsert({where:{slug:'uncategorized'},update:{},create:{name:'Uncategorized',slug:'uncategorized'}});
 if((await prisma.product.count())===0) await prisma.product.create({data:{name:'Welcome Product',slug:'welcome-product',description:'Replace this sample product from the admin panel.',price:499,stock:10,imageUrl:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=80',categoryId:cat.id,keywords:'sample welcome'}});
}
main().finally(()=>prisma.$disconnect());
