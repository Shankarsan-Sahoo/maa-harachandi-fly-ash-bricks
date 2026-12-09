# MAA HARACHANDI FLY ASH BRICKS website

Next.js (App Router), TypeScript, Tailwind CSS, Motion, React Hook Form + Zod.

- Business details: `config/site.ts` (phone, WhatsApp, email and hours are read from `NEXT_PUBLIC_*` env vars and stay hidden until set).
- Products: `config/products.ts`. Process, reasons, applications, gallery: `config/content.ts`.
- The enquiry form opens WhatsApp with the details prefilled, addressed to the WhatsApp number in `config/site.ts`.

```bash
npm install
npm run dev
npm run build
```
