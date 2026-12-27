# Asset migration manifest

Images are stored in this repository. None are loaded from the old sites.

## Migrated photos

| File                                                                     | Original                                                                                   |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `public/media/labserve/team/edward-smathers.webp`                        | labsciinc.com image 1108                                                                   |
| `public/media/labserve/team/bhrugesh-patel.webp`                         | labsciinc.com image 1107                                                                   |
| `public/media/labserve/instruments/agilent-gc-ms-on-bench.webp`          | labsciinc.com image 1732                                                                   |
| `public/media/labserve/industries/pharmaceutical-capsules.webp`          | labsciinc.com image 1093                                                                   |
| `public/media/labserve/industries/cannabis-leaf-inspection.webp`         | labsciinc.com image 1095                                                                   |
| `public/media/labserve/instruments/gc-bench-gas-lines.webp`              | labserve.consulting `20151007_103237-scaled.jpg`                                           |
| `public/media/labserve/instruments/agilent-7890b-gc.webp`                | labserve.consulting `IMG_0436-scaled-e1658878629919.jpg`                                   |
| `public/media/labserve/instruments/gas-regulator-panel.webp`             | labserve.consulting `IMG_20220418_220437_887-scaled.jpg`                                   |
| `public/media/labserve/instruments/tangled-lines-behind-instrument.webp` | labserve.consulting `Screenshot-2023-01-02-071153-2.png`                                   |
| `public/media/labserve/power/nxt-integrity-max.webp`                     | labserve.consulting `INTEGRITY-MAX-2-10-KVAmax-front.png`                                  |
| `public/media/labserve/power/nxt-integrity-max-rt.webp`                  | labserve.consulting `RT-upright-and-laying-down.png`                                       |
| `public/media/labserve/power/nxt-integrity-conditioner.webp`             | labserve.consulting `case4-right-top.png`                                                  |
| `public/media/labserve/stock/circuit-board-repair.webp`                  | labserve.consulting `rfstudio-3825582-scaled.jpg`                                          |
| `public/media/labserve/stock/reagent-bottles.webp`                       | labserve.consulting `science-lab-chemical-bottles-scaled.jpg`                              |
| `public/media/labserve/stock/research-microscope.webp`                   | labserve.consulting `science-research-lab-microscope-scaled.jpg`                           |
| `public/media/labserve/stock/analysts-reviewing-notes.webp`              | labserve.consulting `edward-jenner-4031688.jpg`                                            |
| `public/media/labserve/stock/analyst-at-bench.webp`                      | labserve.consulting `national-cancer-institute-v7ibB19EUbQ-unsplash-scaled.jpg`            |
| `public/media/labserve/stock/tungsten-filament.webp`                     | labserve.consulting `close-up-view-of-tungsten-coils-glowing-in-an-edison-bulb-scaled.jpg` |
| `public/media/labserve/stock/planning-meeting.webp`                      | labserve.consulting `headway-5QgIuuBxKwM-unsplash-scaled.jpg`                              |
| `public/media/labserve/stock/green-sign.webp`                            | labserve.consulting `artem-beliaikin-BpQ-ClsKeXg-unsplash-scaled.jpg`                      |
| `public/media/labserve/stock/exposed-wiring.webp`                        | labserve.consulting `turquoise-brick-wall-with-wires-scaled.jpg`                           |
| `public/media/labserve/stock/laboratory-glassware.webp`                  | labserve.consulting `pexels-rodolfo-clix-1366942-scaled-e1649183078127.jpg`                |
| `public/media/labserve/stock/phone-support.webp`                         | labserve.consulting `contact-customer-service.jpg`                                         |

Every photo was resized to at most 1920 px and saved as WebP.

**Confirm before launch:** the licence for each file in `stock/`, the two
industry photos and the NXT Power product images.

## Not migrated

- 14 uses of cartoon illustrations in the articles.
- Generic handshake, target and magnifier stock photos.
- A classroom photo with another company's logo and an AI watermark.
- A greenhouse photo used for environmental laboratories.
- Client and manufacturer logos, which the client will supply.

## Still wanted

17 images, with titles, dimensions and prompts, are in `docs/image-prompts.md`.
All were supplied on 27 December 2026, with 5 extra versions so that pages do
not repeat a picture. They are AI-generated, in `public/media/generated/`. Six
client logo slots are in `src/config/client-logos.ts`.

## Replaced

11 small images in `public/media/labserve/` were used only by the shortened
articles. They were removed; git keeps them.
