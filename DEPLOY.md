# VisionVault — setup & Hostinger deployment

## 1. Supabase (required before login/app work)
1. Supabase → SQL Editor → run `supabase/migrations/001_init.sql` (tables, RLS, storage bucket, signup trigger, leads).
2. Auth → URL Configuration: set Site URL to your domain; add `https://your-domain/auth/callback` to Redirect URLs.
3. Copy the **service_role** key (Settings → API) into the Hostinger env vars only. Never commit it.

## 2. Stripe
Create a webhook endpoint `https://your-domain/api/stripe/webhook` for `checkout.session.completed` and
`customer.subscription.deleted`; put its signing secret in `STRIPE_WEBHOOK_SECRET`. Plans activate ONLY via this verified webhook.
Plan is matched by amount ($47 Starter / $57 Team / $97 Enterprise) and the `client_reference_id` the app appends to each payment link.

## 3. Hostinger (Node.js Web App / Business or Cloud plan)
- Import the GitHub repo. Framework: Next.js. Node 20+.
- Build command: `npm install && npm run build`   Start: `npm start` (or entry file `server.js`)
- Add every variable from `.env.example` in the Hostinger environment-variables panel.
- Point the domain, enable SSL, set `NEXT_PUBLIC_SITE_URL`.

## Known limitations
- Not yet verified against live Supabase/Stripe/Gemini (sandbox could not reach them): run the checklist in README after setup.
- AI features need `GEMINI_API_KEY`. Search is keyword/tag based, not embeddings.
- Legal pages are placeholders. Reference visuals (photos, video) are original CSS/SVG stand-ins.
