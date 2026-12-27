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

Search engines are kept out until `NEXT_PUBLIC_ALLOW_INDEXING=true`. See
`.env.example` for every setting.

## Changing content

- **Images:** `src/config/media.ts` lists them all. Prompts for the missing ones
  are in `docs/image-prompts.md`; save each file in `public/media/generated/`.
- **Client logos:** `src/config/client-logos.ts`, files in
  `public/media/logos/`.
- **Statistics:** `src/config/labserve-stats.ts`.
- **Articles and policies:** `src/content/`.
- **Who each page is for:** `docs/personas.md`. Read it before changing copy.
- **Colours, type and shape:**
  `docs/website-migration/design-system-reference.md`.

## Checks

Run `corepack pnpm verify` for lint, type, contrast and production build checks.
Run `corepack pnpm test:e2e` after a build for the browser smoke tests.
