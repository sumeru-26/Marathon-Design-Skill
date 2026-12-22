# Typography

The style mixes many type voices on one screen. The order comes from giving each voice
one fixed job and from extreme differences in scale, not from using a single family.

## Type roles

| Role | Look | Job | Free font suggestions |
|---|---|---|---|
| **Condensed display** | Tall, very narrow, heavy sans with sharp notched cuts | Title cards and one-word heroes | Big Shoulders Display, Anton, Bebas Neue |
| **Wide grotesk** | Extended, bold, all caps, often wide tracking | Section headers, panel titles, buttons, status banners (`//SYNC_COMPLETE`) | Archivo (wdth 125), Krona One, Syncopate, Michroma |
| **Heavy neo-grotesk** | Helvetica-like, black weight, tight | Big data such as years, place names and counts (`YEAR 2773`, `SYSTEM`) | Inter Tight 800–900, Archivo Black |
| **High-contrast serif** | Didone or modern serif, elegant and sharp | The *unexpected* voice: verdicts, proper names, premium headers (`ELIMINATED`, character names) | Bodoni Moda, Playfair Display, DM Serif Display |
| **Monospace** | Clean, slightly technical | Body copy, subtitles, terminal text, descriptions, button labels | JetBrains Mono, IBM Plex Mono, Space Mono |
| **Pixel and dot-matrix** | Bitmap, segmented or dot grid | Counters, numerals, tiny status readouts, icons | Doto, Silkscreen, VT323, Pixelify Sans |
| **CJK** | Gothic, mincho or pixel CJK faces | Translated labels, vertical columns, accent words | Noto Sans SC / JP / KR, Noto Serif JP, DotGothic16 |
| **Invented glyphs** | Made-up alien or corporate script built from blocks and strokes | Pure texture standing in for "unreadable" language | Draw them in SVG from rectangles; never a real script set as gibberish |

Fonts are suggestions. If the user names fonts, map them onto these roles.

## Rules

- **Use three to five roles per screen.** A typical story frame uses heavy neo-grotesk
  for the hero, monospace for the subtitle, pixel type for counters, and micro labels in
  the wide grotesk or mono.
- **Use the serif sparingly.** One serif element per screen at most. It works because
  it contrasts with the technical voices around it.
- **Extreme scale contrast.** Hero type is 8–20× the size of the labels around it,
  with no in-between sizes stepping up to it.
- **Mostly all caps** for display and labels. Body copy and subtitles are sentence
  case in monospace.
- **Tracking:** condensed display and neo-grotesk are tight. The wide grotesk and micro
  labels are tracked out by 0.1–0.3em.
- **Micro type is a texture.** Labels of 6–9px are fine when they are clutter.
  Readable content never drops below a legible size.

## Typographic behaviors that build the aesthetic

- **Rotated text:** labels run vertically at 90° along panel edges.
- **Mirrored or flipped text:** a block repeated upside-down or mirrored for symmetry.
- **Duplicated hero:** the same number or word appears twice in the frame, at two sizes or
  on both sides (`2773 … 2773`).
- **Cropped giant type:** letters so large they run off the frame and act as shapes.
- **Ghost type:** huge words at 5–15% opacity in the tone color, behind the content.
- **Mixed scripts:** short Chinese, Japanese or Korean words beside Latin type as labels
  and graphic accents (`目的地`, "destination"). Set them in a CJK font matched to the
  role: a gothic or sans for labels, a mincho or serif beside the serif voice, a pixel
  CJK font for readouts. Vertical columns use `text-orientation: upright`.
  For vocabulary and accuracy rules, see "Using CJK characters" in visual-clutter.md.
- **Code punctuation:** `//`, `_`, `[ ]`, `( )`, `+`, `—` and `.` used as decoration:
  `//SYNC_COMPLETE`, `[ SYSTEM ONLINE ]`, `VEGA REACH—`, `(4)`.
- **Vowel-stripped abbreviations:** `NGHT_SHFT`, `DTRM`, `CRDS` read as system shorthand.

## Subtitles and narration

Story screens set dialogue and narration as a single centered line of monospace near the
bottom of the frame, in white or the ink color. Narration often uses em-dash brackets:
`—sets out for the distant system—`. They have no background box. If a backing is needed,
use a letterbox bar.
