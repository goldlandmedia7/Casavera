# Client Handover Checklist — Casavera Interiors Website

## 1. Pre-handover (freelancer)
- [ ] Final build passes: `npm run build` (39 pages, no errors)
- [ ] Code pushed to GitHub, working tree clean (`git status`)
- [ ] UAT sign-off received in writing (email/WhatsApp "approved" on preview link)
- [ ] Final milestone payment received (transfer ownership only after payment)

## 2. GitHub transfer
- [ ] Transfer repo to client's GitHub account/org (Settings → Transfer ownership)
- [ ] Keep yourself as collaborator with **Write** access (for future maintenance)
- [ ] Client confirms they can see/clone the repo

## 3. Vercel deployment (on a call with client, ~10 min)
- [ ] Client creates their own Vercel account/team
- [ ] Client imports the repo (framework preset: Astro — auto-detected)
- [ ] Build: `npm run build` · Output: `dist/` · No env vars required
- [ ] First deploy succeeds on the `*.vercel.app` URL
- [ ] Connect custom domain: project Settings → Domains → add domain →
      update DNS (A/CNAME as Vercel shows) with registrar
- [ ] Verify: homepage, about, work, services, contact + light/dark toggle

## 4. Credentials handed over (fill in and share securely)
| Item | Value |
| --- | --- |
| GitHub repo URL | |
| Vercel project URL | |
| Production domain | |
| Domain registrar login | |
| Contact form / email destination | |

## 5. Close out old copies
- [ ] Remove / password-protect the freelancer's Vercel deployment
- [ ] Confirm only the client's deployment is publicly live (avoids duplicate sites/SEO split)

## 6. Support terms (agreed in writing)
- [ ] Bug-fix window: ___ days from handover date (___/___/___)
- [ ] After window: paid maintenance retainer at ___/month (updates, content changes, small features)
- [ ] Out of scope (billable separately): redesigns, new pages, new 3D/video assets

## 7. Optional but recommended
- [ ] 15-min walkthrough video (Loom): how to request content edits, how deploys work
- [ ] Client knows content lives in `src/data/` and videos in `public/videos/`
