# LabServe Consulting

Use the Node version in `.nvmrc` and the pnpm version pinned in `package.json`.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm dev --hostname 127.0.0.1 --port 3002
```

Open http://127.0.0.1:3002/. The client portal defaults to
http://127.0.0.1:3100/. Set `NEXT_PUBLIC_LABSERVE_PORTAL_URL` in `.env.local`
before building to use a different portal.

Contact requests, consultation reservations and newsletter signups are stored in
`.labserve/requests.sqlite` on the server. The preview requires a writable
directory and a single persistent server. Email delivery and calendar
synchronization are disabled.

The site contains locally written articles, policy overviews and testimonial
excerpts. The preview requests that search engines skip indexing.

Run `corepack pnpm verify` for lint, type, contrast and production build checks.
