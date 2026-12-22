# Compositions

Recurring screen layouts. Pick the closest one as a starting point and adapt it.

## Layout foundations

- **Strict grid**, usually 12 columns. Panels and data blocks snap to it, and slabs can
  break out to the frame edge.
- **Asymmetry with a mirrored island.** The overall balance is asymmetric, but
  individual data blocks are often mirrored or repeated.
- **Big empty fields.** Large areas of flat ground sit next to dense modules. The
  contrast between empty and dense is the composition.
- **Hard crops.** Slabs, giant type and images run off the frame edge.

---

## 1. Story and cutscene frame (signature)

```
███████████████████ letterbox bar ███████████████████
 ┌                                               ┐
   CODE.01        ░░ tonal grid / marks ░░   CODE
   ▓▓ data                                  data ▓▓
   ▓▓ block          ◎  HERO DIAGRAM        block▓▓
   ▓▓ (mirror)       or HERO WORD/NUMBER   (mirror)
                                       YEAR 2xxx
 └         —centered mono subtitle line—        ┘
███████████████████ letterbox bar ███████████████████
```

- Full-bleed **saturated ground**, or black with glowing line work
- Black **letterbox bars** top and bottom
- **Corner brackets** or crosshairs marking the four corners of the safe area
- **One hero** in the center or at the golden third: a diagram (orbits, globe, waveform),
  a giant year or number, or a place name
- **Mirrored data blocks** on the left and right in the tone color
- **Slabs** of the accent cropping in from one or two edges
- **Subtitle:** centered monospace at the bottom, with no box
- Optional: a perspective plane (a checkerboard or grid floor tilted into depth) carrying UI text

## 2. Title card

- A single giant condensed or neo-grotesk word, centered or cropped
- A flat saturated ground with a faint plus or dot grid in the tone color
- Four small dot matrices at the corners and a footer line of micro text
- Almost nothing else: this is the calmest screen type

## 3. Data module and spec block

A stacked column that acts as a reusable "machine label":

```
2999 ▪ //GLYPHS
┌──────────────┐  ◩ (striped icon)
│ ▌▌▌ ▌▌ barcode│  99   (outline numeral)
│ A1.2          │  2999.1/156
├──────────────┤  CORPNAME
│ ▌▌ ▌▌▌  ▌▌    │  ARTIFICIAL INTELLIGENCE
├──────────────┤  a b c d e f g h
│ · · · · · · ·  │  (calibration table)
└──────────────┘
```

- Built from solid accent panels holding barcodes, with a label column beside them
- Mixes pixel glyphs, an outline numeral and micro mono text
- Can be mirrored, rotated 180° or repeated as a pattern

## 4. Dialogue and transmission

- A wide portrait or video window covering most of the frame, the image recolored into
  the palette
- A **speaker chip** centered on the window's bottom edge: an icon cell plus the name in
  the serif, on an accent fill
- Two to four lines of monospace dialogue below the window, on a dark ground
- Tiny log text in the top corners (`[NET ENGAGED]`, timestamp) and crosshair marks
  in the margins
- A small source tag in the window's top-left corner

## 5. Menu and hub

- A charcoal ground behind a dimmed, blurred 3D scene
- A **left vertical nav** in the wide grotesk, all caps. The selected item gets a
  colored outline or fill, a count chip and a small status tag.
- **Cards** with a solid color header bar (the accent) and dark or light-gray bodies
- **Pill tags** (`PRIORITY`, `MULTI-ZONE`) in accent or inverted fills
- **One primary button** in the accent (lime, for example), wide and flat
- A top bar of currency and status chips, and a bottom bar of input hints
- Clutter stays minimal: faint log text, small corner squares, a ghost logo

## 6. Tooltip and modal

- A solid **electric-color panel** (one saturated hue) with a header row: `!` plus a
  title in the wide grotesk
- Body in monospace, white
- A footer row a shade darker holding the action hint (`→ NEXT STEP`, `Dismiss`)
- Square corners, no shadow, with the scene behind dimmed

## 7. Loading and transition

- A full-frame texture: a distorted 3D tunnel, warped stripes, or a pixel field in
  two saturated hues
- One small centered status cluster: two pixel icons joined by a progress line,
  plus two or three lines of mono status text (`SEARCHING… / TRANSFER IN PROGRESS…`)
- A bottom status chip

## 8. Moodboard plane (backgrounds and wallpapers)

- Layered UI sheets in isometric or tilted perspective, extruded into stair-stepped
  pixel slabs
- A plus and cross grid scattered over everything
- Big ghost type and data modules printed on the planes
- Two or three saturated hues blending across the plane (for example cream and
  orange into violet, or blue into green)

## Sequencing (for multi-frame or animated work)

- Hard cuts between grounds
- Glitch transitions: slices displace, pixel-sort strips sweep, the frame floods with
  one color for a few frames
- Stepped motion (`steps()` timing) for counters and type-on text; no easing on UI
