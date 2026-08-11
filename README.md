# NIXORA SHOP — Production ecommerce starter

Full-stack Next.js + PostgreSQL + Prisma ecommerce application with customer storefront, cart, checkout, UPI/manual verification workflow, admin authentication, product/category/order management, image uploads, contact messages, settings, SEO metadata, sitemap and robots.

## 1. Requirements
- Node.js 20+
- PostgreSQL 14+
- Cloudinary account for production product image uploads
- Gmail SMTP/App Password for order email notifications (optional but recommended)

## 2. Install
```bash
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy
npm run db:seed
npm run dev
```
Open `http://localhost:3000`.

## 3. Admin login
Set these in `.env` before running `npm run db:seed`:
- `ADMIN_EMAIL=rtbusiness3604@gmail.com`
- `ADMIN_PASSWORD=Admin@Nixora2026`

Then open `/admin/login`. For production, change the password after first setup and keep `.env` private.

## 4. Supplied brand assets
The two supplied ImgBB links are page URLs rather than raw image URLs. The app therefore uses `/api/brand-image` to resolve their `og:image` and serve the actual image to the browser. This keeps the supplied assets intact without generating replacements.
- Logo source: `https://ibb.co/ZR3psBHJ`
- Payment QR source: `https://ibb.co/gMsGtZV8`

The settings page can replace either URL with a true image URL later.

## 5. Product images
Admin > Products accepts JPG/PNG/WEBP/AVIF up to 5MB. With Cloudinary configured, uploads are stored in Cloudinary and the returned secure URL is saved in PostgreSQL. Admin can add as many products/images as needed. A direct image URL can also be entered.

Set:
`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.

## 6. Email
Set Gmail SMTP/App Password values in `.env`:
`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`.
The server sends new-order notifications to `STORE_EMAIL` and customer confirmation when a customer email is provided. SMTP credentials never reach browser code.

## 7. Payment
The current production-safe flow is manual UPI payment:
1. Customer scans the supplied QR.
2. Customer enters UTR/reference if available.
3. Order is saved as `PENDING` or `VERIFICATION_PENDING`.
4. Admin verifies the payment and changes status to `PAID`.

No UTR entry automatically marks an order paid. For automatic verification, integrate Razorpay/Cashfree/PhonePe Business using their server-side APIs and webhook signatures, then update `Payment` and `Order.paymentStatus` only after verified webhook events.

## 8. Deployment
Recommended: Vercel/Node-compatible host for Next.js + managed PostgreSQL + Cloudinary. Configure all `.env` variables in the host, run `npx prisma migrate deploy`, then `npm run db:seed` once. Set `NEXT_PUBLIC_SITE_URL` to the real HTTPS domain.

## 9. Main routes
Customer:
- `/`
- `/shop`
- `/categories`
- `/product/[slug]`
- `/cart`
- `/checkout`
- `/order/[orderNumber]`
- `/contact`
- `/privacy-policy`
- `/terms`
- `/refund-policy`
- `/shipping-policy`
- `/sitemap.xml`
- `/robots.txt`

Admin:
- `/admin/login`
- `/admin`
- `/admin/products`
- `/admin/categories`
- `/admin/orders`
- `/admin/messages`
- `/admin/settings`

API:
- `POST /api/admin/login`
- `POST /api/admin/logout`
- `POST/PUT/DELETE /api/admin/products`
- `POST/PUT/DELETE /api/admin/categories`
- `GET/PUT /api/admin/orders`
- `GET/PUT /api/admin/contact-messages`
- `PUT /api/admin/settings`
- `POST /api/upload`
- `POST /api/orders`
- `POST /api/contact`
- `GET /api/products` (extend as needed)
- `GET /api/categories`
- `GET /api/settings`

## 10. Database
Models: `Admin`, `Product`, `Category`, `Order`, `OrderItem`, `Payment`, `ContactMessage`, `Setting`. Orders and stock updates are committed in a PostgreSQL transaction.

## 11. Product lifecycle
Admin creates a product -> product is stored in PostgreSQL -> it appears on `/shop` if active -> slug generates `/product/<slug>` -> share/copy controls use the real current URL. Deletion is blocked when order history references the product; deactivate instead to preserve historical integrity.

## 12. Important production checklist
- Replace the development `JWT_SECRET` with a long random secret.
- Use HTTPS.
- Configure Cloudinary.
- Configure Gmail App Password or another SMTP provider.
- Configure managed PostgreSQL backups.
- Review and replace the generic legal policy text with your final business policies.
- Configure a real payment gateway/webhook if automatic payment verification is required.
- Change the initial admin password after first login.
