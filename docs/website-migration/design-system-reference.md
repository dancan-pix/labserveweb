# Design system reference

The system is derived from the LabServe logo: a rounded graphite frame around a
pale blue field, lettered in a solid grotesque.

## Colour

| Token                               | Value                                    | Use                                  |
| ----------------------------------- | ---------------------------------------- | ------------------------------------ |
| `--labserve-primary`                | `oklch(92.23% 0.055 218.05)`, `#BDEFFE`  | Brand fields, highlights on dark     |
| `--labserve-secondary`              | `oklch(50.19% 0.0138 240.12)`, `#5D656B` | Frame, muted text                    |
| `--sky-50` to `--sky-950`           | Ramp through the primary at step 200     | Links and accents use 650 and darker |
| `--graphite-50` to `--graphite-950` | Ramp through the secondary at step 600   | Text, buttons, dark bands            |

The primary measures about 1.2:1 on white, so it is never text or a thin line on
a light ground. `pnpm check:contrast` measures 65 required pairs in normal and
high contrast.

Tokens flow one way: `tokens.css` (values) to `themes.css` (meaning) to
`globals.css` (utilities). `pnpm lint` rejects raw colours and type sizes in
components.

## Type

Inter Tight, medium weight, one colour. Sizes run fluidly from phone to desktop:
`type-display`, `type-h1` to `type-h4`, `type-lead`, `type-body`, `type-prose`,
`type-label`, `type-caption`, `type-stat`. The earlier gradient text and
capitalised labels are gone.

## Shape, depth, space, motion

- `frame` draws the logo's border around the picture that leads. Its inner and
  outer corners share a centre.
- Two shadows: `shadow-raised` and `shadow-floating`.
- `section-y` and `section-y-tight` scale smoothly; there is no jump at a
  breakpoint.
- The hero trace draws once, then a pen keeps sweeping it like a live
  instrument. The peaks are links and never move. It stops off screen.
- The symptom trace moves when someone chooses a symptom.
- Sections and lists arrive as they are scrolled to. Add `data-reveal` to an
  element; `motion-director.tsx` lists the kinds. Figures count up, step lines
  and the closing trace draw themselves, and linked cards lift on hover.
- Questions open one at a time.
- Nothing is hidden without JavaScript or in print. Reduced motion turns all of
  it off.
- The page scrollbar floats over the content with nothing behind it
  (`page-scrollbar.tsx`, `scrollbar.css`). Touch screens, forced colours and
  visitors without JavaScript keep the browser's own.
- `/resources` shows six articles and adds six more as the reader nears the end.
  Search and filters always cover all of them.

## Grounds

`Section ground` takes `canvas`, `inset`, `brand` or `dark`. Use `brand` once on
a page, for the part that matters most.

## Pictures

`src/config/media.ts` lists every image. `MediaFrame` shows the file, or a
placeholder with title, dimensions and prompt until it exists.
