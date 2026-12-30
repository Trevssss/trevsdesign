# Trevs Design — press-proof rebuild

Next.js 15 + TypeScript app for Trevs Design (Trevor Orji). Built on the press-proof direction in `DESIGN.md`. Deploy on Vercel; Supabase optional (SplitForms fallback works without env keys).

## Public checklist from the old Work page (internal, not shown on the site)
These were internal “Proof we need to collect” items on the public Work page. They belong here, not in the visitor experience:
- Collect source/layered files for each portfolio piece before enabling a layer viewer.
- Get written client approval before publishing any client project or result.
- Confirm which work stays labelled “Studio concept”.
- Ask Trevor for any missing website-care details (response window/SLA) if he wants to publish them.
- Ask Trevor whether the Website + Brand Bundle should align with the estimator's bundle math or stay as the builder-only From ₦280,000 package.

## Decisions made (logged)
1. Business name changed everywhere to “Trevs Design” (the one allowed business-detail change).
2. Website care shown consistently using only existing facts: Care ₦25,000/month (minor updates, backups, uptime monitoring; excludes domain and hosting) and Growth care ₦50,000/month (everything in Care, SEO fixes, reports, priority support; excludes domain and hosting).
3. Both existing pricing systems (pricing builder and /estimate) kept with identical rules and prices until Trevor confirms the bundle model.
4. Case-study layer viewer activates only where real source layers exist; otherwise case pages show the finished artwork and written problem/response. No fake layers.
5. Paystack prepared but switched off until real keys are supplied. Current booking + bank transfer flow stays live.
6. Client project room and studio desk use Supabase auth/RLS when configured; no fake sign-in or invented project data.

## Run locally
```
npm install
npm run dev
```
Node 24 recommended. Visit http://localhost:3000.

## Verify
```
npm run typecheck
npm test
npm run build
npm run audit:links
```

## Environment
Copy `.env.example` to `.env.local`. Never commit secrets. Supabase service-role key and Paystack secret key are server-only.

## Deploy
Connect the repo to Vercel, set environment variables from `.env.example`, then deploy. Legacy `.html` URLs redirect via `src/middleware.ts` and `vercel.json`.
