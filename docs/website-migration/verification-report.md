# Verification report

27 December 2026, branch `feat/bring-site-to-life`. Submitted for review in
[pull request 1](https://github.com/dancan-pix/labserveweb/pull/1). Not
deployed.

## Results

| Check                                                   | Result                                                              |
| ------------------------------------------------------- | ------------------------------------------------------------------- |
| Lint and design token rules                             | Pass                                                                |
| Typecheck                                               | Pass                                                                |
| Contrast                                                | 65 required pairs pass, normal and high contrast                    |
| Production build                                        | Pass                                                                |
| Smoke tests (`pnpm test:e2e`, production build)         | 55 of 55 pass                                                       |
| Accessibility scan (axe, WCAG 2.2 AA and best practice) | 42 scans, 21 addresses at 2 widths, no violations                   |
| Contact, booking and newsletter forms                   | Pass. Test records removed                                          |
| Keyboard: skip link, menu, map, questions               | Pass                                                                |
| Reduced motion                                          | Hero trace is complete at once                                      |
| Image swap                                              | A file placed in `public/media/generated/` replaced its placeholder |

The smoke tests open all 41 pages. On each they check for one main heading, no
sideways scrolling at 375, 390, 768, 1024, 1280, 1440 and 1920 px, loaded
images, no browser errors and no LabSci wording. They also check unique titles,
every internal link and all 41 redirects, and that sections arrive, questions
open one at a time, articles load in sixes and the cookie choice is kept.

The Google Analytics switch was tested with a dummy ID and Google blocked:
nothing is requested before a visitor accepts, and rejecting later removes its
cookies. It has not been tested with a real ID.

## Not checked

- Safari, Firefox and real phones. Tests ran in Chromium only.
- A screen reader. The automated scan does not replace one.
- Page speed on a hosted server.
- Links to other websites.

## Known accessibility exception

The hero animation loops without a pause button, removed on request. WCAG 2.2.2
(level A) asks for a way to stop motion that lasts over five seconds. Automated
scans do not catch this. The animation is off for visitors who prefer reduced
motion.

## Bugs found and fixed

- Unknown article and policy addresses showed the “not found” page but answered
  200 in production. They now answer 404.
- The mobile menu had a transparent background. It was there before this work.
- Article pages scrolled sideways at 1024 px.
- Sections that slid in from the side could widen the page on small screens.
  They now rise instead.

## Before launch

1. **Set `NEXT_PUBLIC_LABSERVE_PORTAL_URL`.** Without it, client portal links
   point to a local address.
2. **Set `NEXT_PUBLIC_SITE_URL`,** then `NEXT_PUBLIC_ALLOW_INDEXING=true` when
   ready to be found. Both take effect at build time.
3. **Decide how form messages reach LabServe.** They are saved to a local file
   and no email is sent. A host without permanent storage would lose them.
4. **Set `NEXT_PUBLIC_GA_ID`** if LabServe wants Google Analytics. Without it
   the cookie question is still asked, but nothing loads after a yes.
5. Point both old domains at this site so the redirects work.

## For LabServe to confirm

1. The seven statistics in `src/config/labserve-stats.ts`.
2. Permission to publish the five testimonials.
3. Water testing. The terms of service exclude sample custody, and it is unclear
   which laboratory performs EPA 522.
4. The ISO 17025 article's clause number, audit interval and percentages.
5. Privacy policy. It says the site uses Google Analytics, but not that visitors
   are asked first or can change their answer under “Cookie settings”.
6. Street address and ZIP code. Both spellings appear in old pages, and the
   policy text repeats it.
7. Training agreement. It names California law and a different company address,
   so it was not published.
8. Photo licences (`asset-migration-manifest.md`).
9. The new wording listed in `content-reconciliation.md`, and the personas.
