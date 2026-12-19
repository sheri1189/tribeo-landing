# Tribeo marketing website

Production-ready marketing site for **Tribeo** — "Find your tribe. Meet in real life."
Built with Next.js 15 (App Router), TypeScript (strict), Tailwind CSS v4, framer-motion (sparingly) and lucide-react. No backend is required; the only network call is the optional Supabase invitation lookup described below.

> **Legal draft notice:** The `/privacy` and `/terms` pages in this project are a complete draft written for this product, but they are **not legal advice**. Review them with a qualified lawyer for your jurisdiction before launch. This notice lives only in this README, not on the pages themselves.

## Requirements

- Node.js **20.9 or newer** (Node 22 LTS recommended)
- npm 10 or newer

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

Quality checks:

```bash
npm run lint
npm run typecheck
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need. Every variable is optional for a local run; the site builds and works without any of them.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://tribeo.example.com` | Canonical URLs, sitemap, robots and social metadata. Set to your real domain in production. |
| `NEXT_PUBLIC_APK_URL` | `/app_file/tribeo.apk` | Where the "Download for Android" buttons point. Use the local path or a full external URL (see APK notes below). |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `hello@example.com` | Contact email shown in the FAQ, closing section, footer and legal pages. |
| `NEXT_PUBLIC_SUPABASE_URL` | _(empty)_ | Supabase project URL for the invitation page, e.g. `https://your-project.supabase.co`. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | _(empty)_ | Supabase **anon** (public) key only. Never put a service-role or secret key here. |
| `NEXT_PUBLIC_INVITE_RPC` | `get_invitation_public` | Name of the Supabase RPC the invitation page calls. |
| `NEXT_PUBLIC_IOS_URL` | _(empty)_ | When set, the disabled "iOS coming soon" buttons become real "Download for iOS" links. |

Only `NEXT_PUBLIC_*` variables are used, and none of them are secrets. The Supabase anon key is safe to expose **only if** your row-level security policies and the invitation RPC are written so the anon role can read nothing except the public invitation fields described below.

## App screenshots

Screenshots live in `public/screens/` with these exact names (780 × 1688 PNG):

- `tribeo-1-discover.png`
- `tribeo-2-friends.png`
- `tribeo-3-table-talk.png`
- `tribeo-4-event.png`
- `tribeo-5-chat.png`
- `tribeo-6-tribe.png`
- `tribeo-7-autopilot.png`

To replace one, drop in a new PNG with the same name and dimensions and rebuild. If a screenshot file is missing, the build still succeeds and that phone frame shows a branded fallback instead of crashing.

## The Android APK

Place the app file at:

```
public/app_file/tribeo.apk
```

The download buttons link to `/app_file/tribeo.apk` with the `download` attribute, and `next.config.ts` serves that path with `Content-Type: application/vnd.android.package-archive` and `Content-Disposition: attachment`. The `.gitignore` deliberately does **not** ignore `public/app_file/`, so you can commit the APK if you choose.

### APK size warning

APK files are often large. Be aware of these limits:

- **GitHub** rejects files larger than **100 MB** in a normal git push (and warns above 50 MB).
- **Vercel** deployments have size limits, and serving a large binary from the deployment can be slow and count against bandwidth.

If your APK is large, host it externally instead and point the site at it:

1. Upload `tribeo.apk` to a **GitHub Release** asset, **Supabase Storage** (public bucket), or any static file host / CDN.
2. Set `NEXT_PUBLIC_APK_URL` to that full URL, for example `https://github.com/you/tribeo/releases/download/v1.0.0/tribeo.apk`.
3. Redeploy. No code change is needed, and you can leave `public/app_file/` empty.

If the APK file is not present yet, the download link simply returns a 404 and the rest of the site works normally.

## Invitation page (`/invite/[token]`)

When someone shares a Tribeo invitation, the link opens `/invite/<token>` on this site. The page:

1. Reads `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `NEXT_PUBLIC_INVITE_RPC` (default `get_invitation_public`).
2. Calls the RPC over the Supabase REST endpoint with `fetch`:
   `POST {NEXT_PUBLIC_SUPABASE_URL}/rest/v1/rpc/{NEXT_PUBLIC_INVITE_RPC}`
   with headers `apikey: <anon key>` and `Authorization: Bearer <anon key>`, and JSON body `{ "p_token": "<token>" }`.
3. Renders friendly states for loading, valid, expired, used, revoked, not found and network errors. If the Supabase variables are not set, it shows an "Invitations are not configured" state instead of crashing.

The route is `noindex` and disallowed in `robots.txt`. It never exposes private data: only the fields below are read.

### RPC contract

Create a Postgres function (exposed via PostgREST) with this signature:

```sql
create function public.get_invitation_public(p_token text)
returns jsonb
language sql
security definer
as $$ ... $$;
```

It must return a single JSON object (a one-row array containing the object is also accepted):

```json
{
  "status": "valid",
  "sender_first_name": "Sofia",
  "sender_city": "Austin",
  "sender_photo_url": "https://example.com/photos/sofia.jpg",
  "message": "Come join our Saturday hike group!"
}
```

- `status` (required): one of `"valid"`, `"expired"`, `"used"`, `"revoked"`, `"not_found"`.
- `sender_first_name`, `sender_city`, `sender_photo_url`, `message` (optional): only return these for a `valid` invitation, and only the sender's **first name**, city, public profile photo and their personal message. Never return email addresses, phone numbers, exact locations, user IDs or other private data.
- Grant execute to the `anon` role only for this function, keep row-level security enabled on the underlying tables, and make tokens unguessable (for example, 32+ random bytes, URL-safe encoded). Consider rate limiting to prevent token guessing.

The page also shows an "Open in Tribeo" button using the `tribeo://invite/<token>` deep link, plus the Android download and iOS coming-soon buttons.

## App links (`.well-known`)

Two placeholder endpoints are included so universal links / app links can be enabled later:

- `/.well-known/assetlinks.json` — replace `com.tribeo.app` with your Android package name and the fingerprint placeholder with your release signing certificate SHA-256 fingerprint.
- `/.well-known/apple-app-site-association` — replace `REPLACE_WITH_TEAM_ID.com.tribeo.app` with your Apple Team ID and bundle ID when the iOS app exists.

Both are served as `application/json`.

## Deploying on Vercel

1. Push this project to a GitHub repository (the ZIP root is the project root; `package.json` is at the top level).
2. In Vercel, choose **Add New → Project** and import the GitHub repository.
3. Keep the framework preset as **Next.js**. The default build command (`npm run build`) and output settings are correct; do not override them.
4. Add the environment variables from the table above under **Settings → Environment Variables** (at minimum `NEXT_PUBLIC_SITE_URL` with your production domain, plus the Supabase variables if you want invitations to work).
5. Deploy. Then attach your custom domain under **Settings → Domains** and update `NEXT_PUBLIC_SITE_URL` to match, then redeploy so canonical URLs, the sitemap and social cards use the real domain.
6. If you committed the APK into `public/app_file/`, confirm the deployment size is acceptable; otherwise switch to the external `NEXT_PUBLIC_APK_URL` approach above.

## Project structure

```
app/            Routes: home, privacy, terms, invite/[token], not-found, error,
                sitemap, robots, OG/Twitter images, icons, .well-known endpoints
components/     Nav, hero, sections, phone frame, logo, UI primitives
components/demos/  Interactive Table Talk composer and event seat counter
lib/            Site config from env, screenshot registry, FAQ data, legal copy
public/screens/ The seven app screenshots
public/app_file/  Drop tribeo.apk here (or use NEXT_PUBLIC_APK_URL)
```

## Notes

- Light, dark and system themes are supported via CSS variables; the choice is saved in `localStorage` and applied before first paint to avoid a flash of the wrong theme.
- The interactive Table Talk and seat-counter demos are labeled "Interactive preview", run entirely in the browser, and use sample data. No user counts, ratings or testimonials are claimed anywhere on the site.
- iOS is honestly shown as "coming soon" (disabled) until `NEXT_PUBLIC_IOS_URL` is set.
