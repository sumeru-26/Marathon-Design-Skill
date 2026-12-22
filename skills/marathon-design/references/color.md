# Color

The skill fixes no palette: the user chooses the colors. This file describes the
*kind* of color and how colors are arranged. Use it to choose colors when the user gives
none, and to arrange the colors they do give.

## Character

- **Saturated to the maximum.** Electric or ultramarine blue, neon and mint green,
  chartreuse, hot pink and magenta, signal red, safety orange, cyan, violet and lemon yellow.
  Every hue is pushed as far toward pure as it will go.
- **Stark neutrals.** Near-black, a deep charcoal for menu screens, and pure white for
  small UI chrome.
- **A warm "paper" option.** Cream or bone neutrals with burnt orange or brown marks
  are a lighter alternative to black.
- **Never muddy.** Avoid pastels, earth tones, beige-gray mid-tones and desaturated
  "tasteful" palettes. A light tint is allowed only as a tonal step of a saturated hue.

## Structure: one ground, one or two accents, one tonal layer

Each screen has:

| Role | What it is |
|---|---|
| **Ground** | One dominant color that fills the frame. Either a dark neutral (black or charcoal) or a full-bleed saturated color. |
| **Accent** | The strongest contrast to the ground. Used for the hero element: a big word, number, slab or diagram. |
| **Accent 2** (optional) | A second high-tension hue in very small amounts: a highlight word, a few pixels, one tag. |
| **Tone** | The ground color shifted lighter or darker (blue on blue, red on black). Most of the clutter lives here. |
| **Ink** | Text color for reading: usually white, black or the ground's opposite. |

### Combinations that read as this style

Use them as shapes to map the user's colors onto, not as fixed values:

- Saturated **blue ground** with **neon green** or **cyan** accents, plus violet or magenta in glitch textures
- **Black ground** with **signal red** line work and a single **chartreuse** highlight
- **Lemon yellow ground** with **red-orange** slabs and black type
- **Hot pink ground** with **yellow** type and hazard stripes
- **Cream ground** with **orange** and brown marks, and a cut of **violet or blue**
- **Charcoal UI** with a **lime** call to action, **electric blue** info panels and a **hot pink** selected row

Pairs are chosen for tension, usually near-complementary or warm against cool:
blue/green, red/yellow, pink/yellow, blue/orange.

## How color is applied

- **Saturated grounds are what mark a story screen.** Cutscene and narrative frames
  often flood the whole frame with a single hue. Functional menus stay on charcoal and
  use color only in chips, headers and buttons.
- **Big flat slabs.** Color arrives as hard-edged rectangles, often cropped by the frame
  edge or cutting through the composition.
- **Tonal clutter.** Most secondary marks (grids, codes, barcodes, ghost type) are
  tone-on-tone, a step lighter or darker than the ground. This keeps a busy frame
  calm. Only the few elements that matter use the accent.
- **Recolor imagery.** Photos and 3D renders are pushed into the palette as duotone,
  posterized, dithered, halftoned or thermal-looking images. Never leave an image in
  natural color on a stylized screen.
- **Hard switches between frames.** Sequences flip whole grounds (black → red → yellow
  → pink) and never fade between hues.
- **Checkerboards and pixel steps** in accent and ground give large areas texture
  without adding a new color.

## Screen treatments (the only place soft effects belong)

The graphics underneath are flat. On top of them, a light treatment layer suggests a
display device:

- Fine horizontal scanlines over the whole frame, at low opacity
- Slight bloom or glow on bright elements over a dark ground
- Chromatic aberration (RGB split) on edges during glitches
- Dithering, halftone dots and pixel-sorting or datamosh strips at the frame edges
- Dimming and blurring the scene behind a modal panel

Do not use gradient fills on buttons or panels, glassmorphism cards, or soft drop
shadows.

## When the user gives colors

- Map them onto the roles above, choosing ground, accent and tone by saturation and
  contrast.
- If they give only one color, derive the tone from it and choose a stark neutral for ink.
- If a requested color breaks the principles (a pastel, a muted brown), use it anyway,
  give it a role where it does the least harm (often the tone), and briefly mention the
  trade-off.

## Legibility

Clutter may be low contrast on purpose. **Readable content may not be:** body text,
subtitles, buttons and key numbers must meet WCAG AA against their local background.
