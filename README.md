# LapPulse Web (Next.js Serverless + Creem MoR Checkout Template)

Zero-App-Review landing page, free interactive SWOLF & Active Pace diagnostic tool, and ready-to-wire Merchant-of-Record (Creem.io) checkout + HMAC-verified webhook pipeline for **LapPulse**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Verification

```bash
npm test
npm run build
```

## Enabling Live Creem.io Payments (1 Minute)

Add these environment variables in **Vercel Project Settings -> Environment Variables**:

- `CREEM_API_KEY` — Your Creem test or live API key
- `CREEM_PRODUCT_ID_PRO` — Creem product ID
- `CREEM_WEBHOOK_SECRET` — Creem webhook signing secret (used by `POST /api/webhook/creem`)
- `CREEM_API_BASE` — `https://test-api.creem.io` (test) or `https://api.creem.io` (live)

When unset, `POST /api/checkout` automatically routes to `/checkout/sandbox`, allowing full end-to-end HMAC webhook testing without external credentials.
