---
name: marathon-design
description: Creates visual designs, UI mockups, web pages, posters, title cards and cinematic or story screens in a dense, graphic sci-fi interface style inspired by the game Marathon. It uses harsh, maximally saturated colors (often full-bleed), a mix of type voices (condensed, wide grotesk, Didone serif, mono, pixel), and layered decorative clutter (codes, barcodes, registration marks, glitch strips) kept in check by a strict hierarchy. Use it when the user asks for a "Marathon style" or "Marathon-like" design, or for a cyber-industrial, graphic-realism or glitchy sci-fi UI.
---

# Marathon-Style Visual Design

Design screens that feel like the output of a dense, slightly alien machine. Use
flooded saturated color, a mix of type voices, and layers of technical clutter, all held
together by one crisp hero element and a strict grid.

The two hallmarks:
1. **Harsh, saturated color**, often filling the whole frame.
2. **Abundant but disciplined clutter.** Lots of decorative marks and data that build
   atmosphere without competing with the content.

## Workflow

1. **Identify the screen type.** It decides how much clutter to use. The types are:
   story or cutscene frame, title card, data module, dialogue, menu or hub, modal, and
   loading screen. See [references/compositions.md](references/compositions.md) for each layout.
2. **Set the palette.** Use the user's colors if they give any, assigned to the roles
   *ground, accent, accent-2, tone, ink*. If they give none, choose harsh, saturated
   colors following [references/color.md](references/color.md). Fill in the roles in
   [assets/tokens.css](assets/tokens.css).
3. **Choose the type voices.** Pick three to five of the roles in
   [references/typography.md](references/typography.md). At most one serif element per screen.
4. **Place the hero.** Choose one element (a word, number, diagram or image) and give it
   full contrast and real size.
5. **Add clutter in clusters.** Draw from [references/visual-clutter.md](references/visual-clutter.md),
   following the restraint rules and the clutter budget for the screen type.
   [assets/effects.css](assets/effects.css) has ready-made classes for HTML output.
6. **Add the screen treatment.** A light pass of scanlines, glow or glitch slices.
7. **Run the checklist** below.

For a worked example, see [examples/story-frame.html](examples/story-frame.html).

## Core rules

- **Original work only.** Evoke the aesthetic, but never reproduce the game's logos,
  wordmark, faction or company names, characters, places or screenshots.
- **Clutter data mixes project and nonsense.** When the design is for a known project,
  derive about a third to a half of the codes, flags and log lines from it (its name,
  features, versions, dates), shortened into system shorthand. Make up the rest.
  Never use personal data or secrets.
- **Use CJK as clutter.** Add one to three short, correctly used Chinese, Japanese or
  Korean words per story screen (labels, vertical columns, translated tags), as the
  references do.
- **The user's colors take priority.** Map them to roles. If one breaks the principles,
  use it anyway and briefly mention the trade-off.
- **Use one ground per screen**, either a dark neutral or a full-bleed saturated hue.
  Story screens lean toward saturated grounds, and menus toward charcoal.
- **Make most clutter tonal**, a step off the ground color. Only the hero and a few
  key marks get the accent.
- **Cluster the clutter**, push it to the edges and corners, and snap it to the grid.
  Leave large areas of flat ground.
- **Never put clutter under readable text.** Subtitles, body text and buttons stay legible
  (WCAG AA).
- **Keep graphics flat underneath, with treatments on top.** Glow, scanlines and glitch
  are allowed only as a light display layer. No gradient buttons, glass cards or soft
  shadows.
- **Recolor all imagery** into the palette (duotone, dither, posterize).

## Checklist

- [ ] One unmistakable hero element; everything else is subordinate
- [ ] Palette is the user's, or harsh saturated hues, mapped to ground, accent and tone
- [ ] Three to five type voices with extreme scale contrast, and at most one serif element
- [ ] Clutter matches the budget for the screen type, is clustered, mostly tonal and on the grid
- [ ] Large areas of flat ground remain; the frame does not feel evenly noisy
- [ ] Readable text sits on a clean ground and passes contrast
- [ ] Clutter data is rhythmic and reused, mixing project-derived strings (if there is a project) with nonsense
- [ ] CJK words are real, correctly used, rendered by a loaded font, and within the per-screen count
- [ ] Contains no names, logos or assets from the game

## Files

- `references/color.md`: the kind of color, palette roles, how color is applied, screen treatments
- `references/typography.md`: type roles, font suggestions, typographic behaviors, subtitles
- `references/visual-clutter.md`: clutter element library, restraint rules, budget per screen type, project-derived data, CJK vocabulary
- `references/compositions.md`: layouts for story frames, title cards, dialogue, menus and more
- `assets/tokens.css`: color-role and type-role variables (the colors are left for the user)
- `assets/effects.css`: utility classes for scanlines, plus fields, barcodes, hazard stripes and corners
- `examples/story-frame.html`: a complete cutscene-style frame
