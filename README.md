# The Craft Lance

Official website for The Craft Lance, a digital studio founded by Videsh Thota and based in Hyderabad.

This repository is the source of truth for the Cloudflare Worker `the-craft-lance-web-7c91`.

Canonical site URL is set in `src/lib/site.js` as `SITE_URL`. Change that one value if a custom domain is added later, then rebuild.

## Local development

```bash
npm install
npx wrangler d1 migrations apply the-craft-lance-inquiries-7c91 --local
npm run preview
```

Create a local `.dev.vars` file for dummy secrets when testing contact and admin. Do not commit `.dev.vars`.

Required secret names:

- `EMAIL_USER`
- `EMAIL_PASS`
- `ADMIN_PASSWORD_HASH`
- `ADMIN_SESSION_SECRET`

Optional verification tags, omitted when unset. These are read at request time by `worker.js`, so they can be added later without a rebuild:

- `GOOGLE_SITE_VERIFICATION`
- `BING_SITE_VERIFICATION`

## Build

```bash
npx opennextjs-cloudflare build
```

## Deploy

The owner deploys from a machine with Cloudflare credentials. After a local OpenNext build:

```bash
npx wrangler versions upload
npx wrangler deploy
```

Do not submit test inquiries to the live site.
