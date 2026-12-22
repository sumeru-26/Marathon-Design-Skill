# Visual Clutter

The style depends on small, mostly decorative elements that make a screen feel like
the output of a dense, half-understood machine. None of them carry information the
viewer needs. The skill lies in using a lot of them without overwhelming the viewer.

## Why it works

Clutter builds atmosphere: calibration, bureaucracy, telemetry, a system talking to
itself. The viewer reads the one or two things that matter and takes in the rest as
texture. If clutter competes with the content, it has failed.

## Element library

### Marks and registration
- **Plus and cross marks** (`+`, `×`) scattered on an even grid across a field, or
  sitting on grid intersections
- **Corner brackets and viewfinder corners** framing a panel, a portrait or the whole frame
- **Crosshairs and target reticles**, small with thin strokes
- **Small solid squares** pinned to panel corners or the ends of rules

### Data strings
- **Codes and serials:** `SDR37 2445556`, `EXP2145690`, `A1.2`, `E3.128`, `2999.1/156`
- **Status flags:** `QR EXC FF +`, `[ ONLINE ]`, `COORD.`, `PUBLIC.`, `ARCHIVE`
- **Underscored system names:** `SOL_EARTH_MARS`, `UNIT_07_A`
- **Version strings and timestamps:** `v.1.001.01`, `0 7.34.12`, `T-00:35:12`
- **Terminal log blocks:** three to eight lines of tiny mono text, such as
  `[NET ENGAGED] / INTERFACE INITIALIZED / VERIFYING BLOCK 3 ... OK`
- **Calibration tables:** a small grid of single characters or digits in columns

Fill these from two sources, mixed together (see "Writing the data" below):
**project-derived strings** taken from whatever the design is for, and **nonsense
strings** that only sound technical. Never reuse the game's own faction, company, place
or character names, or its logos.

### CJK script fragments
- **Short Chinese, Japanese or Korean words** set as labels, tags and readouts, the
  way the reference screens drop `目的地` ("destination") or `路径` ("path") beside
  Latin type
- **Vertical CJK columns** running down a panel edge, characters upright
- **A CJK echo of a Latin label:** `DESTINATION 目的地`, `STATUS 상태`
- **Occasional mid-size CJK** next to the hero, in the accent, as a graphic shape

See "Using CJK characters" below for vocabulary and rules.

### Graphic fragments
- **Barcodes:** vertical stripes of uneven widths, often filling a whole panel
- **Dot matrices:** 4×4 or 5×5 dot clusters, and halftone dot fields
- **Placeholder boxes:** a rectangle with an X through it, like a wireframe image slot
- **Hazard stripes:** diagonal stripe bars at 45°, sometimes as an angled cap on a panel
- **Checkerboards and stair-stepped pixel blocks**
- **Small icons:** clover or quatrefoil shapes with an x or + inside, pixel human
  figures, arrows, numbered keypads (`1 2 3 / 4 5 6 / 7 8 9`)
- **Section numerals:** `01.` set large in a rounded stencil or pixel face

### Diagrams
- **Concentric circles and orbits:** rings, arcs and a dot on a path
- **Nested rectangles** shrinking toward a center to make a tunnel effect
- **Waveforms and contour lines:** stacked lines that bulge like a signal
- **Connector lines:** a thin line with a dot at each end linking a label to a target

### Structural lines
- **Hairline rules** dividing columns, with heavier bars of 2–6px for emphasis
- **Measurement ticks** along an edge
- **Panel header bars:** a solid strip with a label knocked out of it

### Glitch and texture
- **Pixel-sort and datamosh strips:** bands of smeared vertical or horizontal pixels,
  usually at the frame edges or cutting across one band of the screen
- **Scanlines** and **dithered** fills
- **Repeating ticker bands:** a marquee strip that repeats one phrase with `+` separators
- **Displaced slices:** a horizontal band of the frame offset a few pixels sideways

### Ghost layers
- Huge type or logos at 5–15% opacity behind the content
- Faint secondary UI (an extra panel or a log) dimmed nearly into the ground

## Restraint rules

1. **One hero, crisp.** Exactly one element has full contrast and real size: the hero
   word, number, image or diagram. All clutter is subordinate to it.
2. **Make clutter tonal.** Roughly 80% of clutter elements use the *tone* color (a
   step from the ground) or thin strokes. Only a few take the accent.
3. **Cluster, don't sprinkle.** Group clutter into modules: a data block, a stacked
   spec column, a corner readout. Leave large areas of flat ground in between. Even
   scattering looks like noise, and clusters look designed.
4. **Push to the edges and corners.** Clutter lives in corners, along the edges and
   beside the hero. The center and the reading areas stay clean.
5. **Keep it small.** Clutter is tiny next to the hero (micro labels, thin rules,
   small marks) or it is giant and faint (ghost type, cropped slabs). Avoid the middle
   sizes, where clutter starts to compete.
6. **Snap to the grid.** Every element aligns to the grid or repeats regularly (marks
   on intersections, rhythmic barcodes). Repetition reads as order.
7. **Use symmetry for calm.** Mirroring a data block left and right (or top and bottom)
   lets a dense frame feel stable.
8. **Never under text.** Readable text has a clean ground behind it. Clutter can frame
   it but must not cross it.

## Clutter budget by screen type

| Screen | Clutter level | Notes |
|---|---|---|
| Story, cutscene and title cards | **High** | Full vocabulary, saturated ground, glitch strips allowed |
| Loading and transition screens | **High** | One status line plus heavy texture |
| Dialogue and transmissions | **Medium** | Clutter around the portrait frame, reading area clean |
| Menus, hubs and cards | **Low** | Ghost logs, faint corner marks and header chips only; function first |
| Tooltips, modals and forms | **Minimal** | A colored header bar, a `!` mark, maybe one micro label |

## Writing the data

### Mix project-derived and nonsense strings

When the design is for a known project (a product, app, repo, event, brand or
document), pull some clutter from it so the frame feels like *that* project's
machine. Fill the rest with nonsense. Aim for roughly **one third to one half
project-derived**. With no project context, use nonsense only.

**Where to find project material:** the project or product name, feature and
section names, version numbers, release or event dates, a repo or package name,
route and file names, units and domain terms, a tagline or mission statement, and
city or location for a physical venue.

**Turn it into system shorthand:**

| Source | Treatment | Result |
|---|---|---|
| Project "Night Shift" | Strip the vowels, add an underscore | `NGHT_SHFT` |
| Version 2.4.0 | Dotted code | `NS.2.4.0`, `v.2.004.00` |
| Launch on 2027-03-14 | Compact timestamp | `27.03.14`, `T-0314` |
| Feature "Live Sync" | Status flag | `[ LIVE_SYNC ]`, `SYNC EXC FF +` |
| Route `/api/orders` | Path readout | `//API/ORDERS` |
| Tagline "built for the late crowd" | Terminal log line | `> BUILT FOR THE LATE CROWD ... OK` |
| Initials plus a number | Serial | `NS-07 4410982` |

**Keep it safe and quiet:**
- Project strings are clutter: tiny, tonal and partial. The hero uses the project's
  real name only when the user wants that.
- Use only public-facing material. Never put personal names, emails, phone numbers,
  internal hostnames, keys, tokens or other secrets into clutter, even abbreviated.
- If the project name is itself the game's name or one of its trademarks, use an
  abbreviation or a generic stand-in.
- When unsure whether there is a project, or what it is, use nonsense only.

### Make nonsense strings plausible and rhythmic, not random

- Mix letter prefixes with digit runs: `[A-Z]{2,4}[0-9]{2,8}`
- Use dotted or slashed versions: `A1.2`, `E3.128`, `2999.1/156`
- Reuse a few strings across the frame (the same code in three places reads as a
  system, and many unique codes read as noise)
- Fit the theme: a frame about travel gets coordinates and years, and a frame about a
  character gets IDs and status flags
- Interleave the two kinds: a project serial next to a nonsense flag reads as one system

## Using CJK characters

The reference screens use CJK characters as clutter and as secondary labels. Use them
the same way.

**How many:** one to three CJK elements per story or cutscene frame, at most one on a
menu, and none on modals. Use one script per screen, or two at most.

**Where they go:**
- Next to a Latin label, as a translation of it
- In a vertical column along an edge (`writing-mode: vertical-rl; text-orientation: upright`)
- Inside a data block or tag chip, in the tone color
- Once in a while at mid size beside the hero, in the accent

**Accuracy rules:**
- Use real words with the right meaning, never random characters or machine
  gibberish. When in doubt, use a word from the table below.
- Match the meaning to what the word labels or to the project: a word for
  "destination" by a map, a word for "warning" by hazard stripes.
- Do not mix Simplified and Traditional Chinese in the same word. Use Japanese kana
  only in Japanese words and Hangul only in Korean ones.
- Translate project terms by meaning, not by sound, unless you are certain of a standard
  katakana or Hangul spelling. Short, common words are safest.
- Load a font that covers the script (see `--m-font-cjk` in `assets/tokens.css`)
  so no characters fall back to blank boxes.

**Vetted vocabulary:**

| Meaning | Chinese (Simplified) | Japanese | Korean |
|---|---|---|---|
| Destination | 目的地 | 目的地 | 목적지 |
| Path / route | 路径 | 経路 | 경로 |
| System | 系统 | システム | 시스템 |
| Data | 数据 | データ | 데이터 |
| Status | 状态 | 状態 | 상태 |
| Connection | 连接 | 接続 | 연결 |
| Signal | 信号 | 信号 | 신호 |
| Coordinates | 坐标 | 座標 | 좌표 |
| Warning | 警告 | 警告 | 경고 |
| Danger | 危险 | 危険 | 위험 |
| Exit | 出口 | 出口 | 출구 |
| Archive / record | 档案 | アーカイブ | 기록 |
| Complete | 完成 | 完了 | 완료 |
| Access | 访问 | アクセス | 접근 |
| Unit / module | 模块 | モジュール | 모듈 |
| Restricted | 限制区域 | 立入禁止 | 출입 금지 |
