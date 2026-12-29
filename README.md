# AzurSMP store

Next.js (App Router, `src/`), Tailwind CSS v4, shadcn/ui and oxlint.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # oxlint
npm run build
```

## Before going live
- `src/lib/config.ts`: server IP, Discord link, support email, sale, recent purchases.
- `src/lib/products.ts`: the catalogue is placeholder data.
- Checkout is not connected. Wire `cart-sheet.tsx` to Tebex or another provider.
- "Log in" only remembers the typed name; it does not verify the account.
- Write the Terms, Refunds and Privacy pages.

Add more shadcn components with `npx shadcn@latest add <name>`.
