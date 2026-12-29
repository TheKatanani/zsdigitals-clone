# ZS Digitals Homepage Clone (Educational Exercise)

A static, bilingual (`en` default at `/en`, `ar` RTL at `/ar`) clone of the **homepage** of `https://zsdigitals.online/`, built to practice a structured vibe-coding workflow.

> **Disclaimer:** This repository is strictly for educational/learning purposes. Original visual identity and copy belong to ZS Digitals. All secondary navigation buttons, external links, and the WhatsApp floating button are intentionally non-navigating placeholders.

## Stack
- **Next.js 15** (App Router, `output: 'export'`)
- **TypeScript**
- **Tailwind CSS v4** (logical properties for seamless LTR/RTL mirroring)
- **`next-intl`** (static rendering without `middleware.ts`)
- **`lucide-react`**

## Scripts
```bash
npm run dev      # Local dev server
npm run build    # Static export to ./out
```

## Static Routes
- `/` — redirects cleanly to `/en/`
- `/en/` — English (LTR)
- `/ar/` — Arabic (RTL)
