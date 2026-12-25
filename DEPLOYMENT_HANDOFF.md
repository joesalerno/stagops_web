# STAGOPS Deployment & Owner Handoff Walkthrough

This walkthrough covers every remaining step to finish deploying the new STAGOPS site, cut over from Squarespace (`www.stagops.com`), and hand the project off cleanly to the site owner.

---

## Step 1: Commit and Push Your Latest Changes

Verify your local changes are committed and pushed to GitHub so Vercel builds the latest version:

```powershell
git status
git add .
git commit -m "Prepare site for deployment and owner handoff"
git push origin main
```

Wait for Vercel to finish building and verify the deployment status in the Vercel dashboard (targeting `https://stagops-web.vercel.app/`).

---

## Step 2: Remaining Past-Event Gallery Photos (Completed!)

All core site assets (`public/media/site/`), all 58 `/media` patch thumbnails (`public/media/patches/`), all 44 lore entries (`public/media/lore/`), and all **1,804 past-event gallery photos** (`public/media/gallery/`, 314.3 MB) are now mirrored locally with zero failures and rewritten to local paths. Total `public/media/` size is **389 MB** (well under GitHub's 1 GB warning). Zero `images.squarespace-cdn.com` references remain in `src/` or `content/`.

If you ever want to re-run the mirror script after adding Squarespace URLs:

```powershell
node scripts/mirror-gallery-media.mjs --dry-run
node scripts/mirror-gallery-media.mjs
```

If you prefer not to keep `public/media/gallery/` (314.3 MB) in Git, you can upload that folder to **Cloudflare R2**, **Vercel Blob**, **AWS S3**, or **Cloudinary**, replace `/media/gallery/` references with the bucket's public base URL, and remove the local folder before committing.

---

## Step 3: Connect Live Form Endpoints (Contact & Newsletter)

Right now, both forms work safely with fallbacks:
- **`/contact`** opens a pre-filled `mailto:info@stagops.com` draft if unset.
- **Footer newsletter signup** displays a fallback notice directing visitors to `info@stagops.com` if unset.

To enable direct form submissions:
1. Create two endpoints in a form provider such as **Formspree** (free tier works), **Getform**, or a **Vercel Serverless Function** (e.g., forwarding to `info@stagops.com` via Resend):
   - One endpoint for the **Contact Us** form (receives JSON: `{ firstName, lastName, email, subject, message }`).
   - One endpoint for the **Newsletter Signup** form (receives JSON: `{ email }`).
2. In **Vercel → Project Settings → Environment Variables**, add:
   - `VITE_CONTACT_FORM_URL` = your contact form endpoint URL
   - `VITE_SIGNUP_FORM_URL` = your newsletter signup endpoint URL
   *(Set both for **Production** and **Preview** if desired.)*
3. Trigger a **Redeploy** in Vercel (Vite embeds `VITE_*` variables at build time, so changing them requires a rebuild).
4. Submit a test message on `/contact` and a test email in the footer signup form, confirming both arrive in the owner's inbox.

*(See [`.env.example`](./.env.example) for the full variable list.)*

---

Wait do I need to create an account at tina.io if I want the owner to be able to edit the site online? How does that all work again? Do changes made with tina get pushed to git? I went to stagops-web.
## Step 4: Configure TinaCMS Cloud (Optional — Only If Owner Will Edit Online)

Skip this step if content updates will be handled via Git or local `npm run dev`.

If the owner wants to edit pages/events online at `https://www.stagops.com/admin`:
1. Create a project at [TinaCMS Cloud](https://app.tina.io/) connected to `joesalerno/stagops_web` (branch `main`).
2. Copy the **Client ID**, **Read-Only Token**, and **Content API URL**.
3. In **Vercel → Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_TINA_CLIENT_ID`
   - `TINA_TOKEN`
   - `TINA_BRANCH` = `main`
   - `VITE_TINA_API_URL`
   - `VITE_TINA_TOKEN`
4. Redeploy in Vercel — `scripts/build.mjs` automatically switches from local mode to TinaCloud mode when `NEXT_PUBLIC_TINA_CLIENT_ID` and `TINA_TOKEN` are set, and `vercel.json` routes `/admin` to `/admin/index.html`.
5. Test signing in at `https://www.stagops.com/admin`.
6. **Important note for the owner:** The following pages currently read from code rather than live Tina collections:
   - `src/pages/EventTypes.jsx`
   - `src/pages/EventTypeArchive.jsx`
   - `src/pages/About.jsx`
   - `src/pages/Sponsors.jsx`
   - `src/pages/Antlers.jsx`
   Let the owner know (or wire those pages to Tina collections later if they need self-serve editing there).

---

## Step 5: Connect the Custom Domain & Cut Over DNS

1. In **Vercel → Project Settings → Domains**, add:
   - `www.stagops.com` (primary)
   - `stagops.com` (redirect to `www.stagops.com` — matches the legacy site's canonical URL and `public/sitemap.xml`)
2. Vercel will display the exact DNS records to configure at the domain registrar (typically):
   - **Apex (`@`)**: `A` record pointing to Vercel's recommended IP (check Vercel dashboard for the exact current IP).
   - **`www`**: `CNAME` record pointing to `cname.vercel-dns.com`.
3. Lower the TTL if possible before switching, update the DNS records at the registrar, and remove old Squarespace `A`/`CNAME` records.
4. Wait for Vercel to verify DNS and issue the **SSL/HTTPS certificate** (usually 5–30 minutes).
5. Confirm `http://stagops.com`, `https://stagops.com`, and `http://www.stagops.com` all redirect cleanly to `https://www.stagops.com`.

> **Keep Squarespace Email/MX Records Untouched!**
> If `info@stagops.com` uses Google Workspace or another provider configured in DNS, **do not delete `MX`, `TXT` (SPF/DKIM/DMARC)** records during the web DNS switch.

---

## Step 6: Live Smoke Test Checklist

Once `https://www.stagops.com` resolves to Vercel, test on **both desktop and mobile**:

- [ ] `/` and `/home` — Hero carousel cycles smoothly, arrows work, intro video plays, 2026 Events list renders correctly.
- [ ] Header navigation — All internal routes and external links (RULES, DISCORD, SWAGOPS, AAR/FEEDBACK, Facebook, Instagram) work; mobile hamburger menu opens/closes cleanly.
- [ ] `/upcoming-events` — All 6 event warnorder links work (including **OP Radiant Dawn**).
- [ ] `/eventypes` — All 4 event-type logos and descriptions render sharply; archive links open internal `/eventypes/:slug` pages.
- [ ] `/eventypes/midsummer-nightmare-4`, `/eventypes/clawhammer-3-shattered-idols`, `/eventypes/spring-offensive-13`, `/eventypes/staghunt-2021`, `/eventypes/clawhammer-2` — Copy, dates, Google Calendar/map links, and prev/next navigation work.
- [ ] `/media` — All 58 event patch thumbnails load, `msnm5` reads **MidSummer Nightmare: 4**, and spot-check 3–4 `/media/:slug` detail pages (confirm gallery images, links, and prev/next navigation).
- [ ] `/loremenu` — Subtitle displays, all 4 columns line up, 4 unlinked items appear as plain text, and spot-check several lore pages (including `/rtfct-ubztrbls`).
- [ ] `/antlers` and `/antlers/gallery` — Cover image loads, card navigates to gallery, all antler images load.
- [ ] `/sponsors` — 2-column desktop grid (1 column mobile), no extra heading, all partner links open properly.
- [ ] `/about` — All 4 team photos load and external links work.
- [ ] `/contact` — Labels sit above inputs, validation works, form submits cleanly (or opens `mailto:info@stagops.com`).
- [ ] Footer — Social links work, newsletter signup behaves as expected, copyright displays correctly (no Squarespace branding).
- [ ] Browser tab shows the new STAGOPS favicon (`public/favicon.svg`).
- [ ] `https://www.stagops.com/sitemap.xml` and `https://www.stagops.com/robots.txt` return `200 OK`.
- [ ] Paste `https://www.stagops.com/` into Discord/Facebook debugger to verify Open Graph title, description, and preview image.

---

## Step 7: Search Engine & Decommissioning

1. Submit `https://www.stagops.com/sitemap.xml` in **Google Search Console** (and Bing Webmaster Tools if used).
2. Keep the Squarespace site active for **1–2 weeks** after cutover only if you want a quick rollback safety net — just ensure DNS points to Vercel and all gallery images are already mirrored (Step 2).
3. Export any remaining Squarespace analytics, form submission history, or subscriber lists the owner wants to keep.
4. Cancel the Squarespace **website** subscription (be careful not to cancel Google Workspace email or the domain registration if Squarespace manages either).

---

## Step 8: Owner Handoff Package

Confirm the site owner has ownership/admin access to every account and receives a short summary:

- [ ] **GitHub repository**: Transfer ownership or add owner as admin to `joesalerno/stagops_web`.
- [ ] **Vercel project**: Transfer project or invite owner to the Vercel team.
- [ ] **Domain registrar**: Confirm owner holds the login and auto-renew is enabled.
- [ ] **Form provider account** (if configured in Step 3): Confirm notifications go to `info@stagops.com` and owner has access.
- [ ] **TinaCMS Cloud account** (if configured in Step 4): Add owner as admin.
- [ ] **External storage bucket** (if using Option B in Step 2): Confirm owner has access and billing ownership.
- [ ] **Email / Workspace**: Confirm `info@stagops.com` continues receiving email cleanly.
- [ ] Share [`README.md`](./README.md) with the owner as the quick-reference guide for updating content, upcoming events, warnorders, and past-event archives.
- [ ] Confirm **who to contact** for future edits or emergency rollbacks (Vercel lets you instantaneously promote any previous deployment in the **Deployments** tab).
