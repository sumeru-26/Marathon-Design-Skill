# Marathon-Design-Skill

A Claude skill for visual design in a style inspired by the UI and cinematics of the game
Marathon. It produces harsh, saturated color, a mix of type voices, and dense but
disciplined decorative clutter.

The skill doesn't fix a palette. You give the colors, and the skill decides how to use
them: which one fills the screen, which is the accent, and which is the tone-on-tone
texture.

## Layout

```
.claude-plugin/plugin.json             plugin manifest
skills/marathon-design/
  SKILL.md                             entry point: workflow, core rules, checklist
  references/
    color.md                           the kind of color, palette roles, screen treatments
    typography.md                      type roles, font suggestions, typographic behaviors
    visual-clutter.md                  clutter element library and restraint rules
    compositions.md                    story frames, title cards, dialogue, menus and more
  assets/
    tokens.css                         color-role and type-role variables (colors left blank)
    effects.css                        scanlines, plus fields, barcodes, hazard stripes, corners
  examples/
    story-frame.html                   a complete cutscene-style frame
testing/                               builds and hosts a with/without comparison
  run.mjs                              the test script
  brief.md                             the website instructions given to both builds
  compare.html                         the side-by-side viewer
reference-screenshots/                 the inspiration (not part of the installed skill)
  game-screenshots/                    in-game UI, cutscenes and story screens
  digital-background/                  frames from the game's moodboard
```

## Install

- **As a personal skill:** copy `skills/marathon-design/` to `~/.claude/skills/marathon-design/`.
- **As a project skill:** copy it to `.claude/skills/marathon-design/` in your project.
- **As a plugin:** add this repo as a plugin marketplace or plugin source in Claude Code.
- **On claude.ai:** zip the `marathon-design` folder and upload it under Settings → Capabilities → Skills.

## Usage

Ask for a design and name your colors, or leave them out:

> Make a Marathon-style title card for "Night Shift" using electric blue and lime.

> Design a story-screen landing page in the Marathon style.

## Testing

The test script has Claude build the same website twice, once with normal Claude Code and
once with this skill, then hosts both on your computer so you can compare them. You need
[Node.js](https://nodejs.org) 22 or newer and a signed-in `claude` command.

```
node testing/run.mjs
```

Each site has a company home page, a data dashboard, a long blog article and a settings
page. When both are done, a side-by-side view opens at `http://localhost:4100`, and each
site also gets its own address. A run uses your Claude plan or API credit.

| Command | What it does |
|---|---|
| `node testing/run.mjs --colors "electric blue and lime"` | Ask both builds for specific colors |
| `node testing/run.mjs --model sonnet` | Use a different model (the default is `opus`) |
| `node testing/run.mjs --serve` | Host the most recent run again without rebuilding |
| `node testing/run.mjs --help` | List every option |

Both builds get the same instructions from [`testing/brief.md`](testing/brief.md); the
skill build is also told to use the skill. Your own settings, plugins and MCP servers are
ignored, so the skill is the only difference. Results and logs are saved in
`testing/output/`, which Git ignores.

## Inspiration

The style rules come from studying these references:

- [`reference-screenshots/game-screenshots/`](reference-screenshots/game-screenshots/): story and
  cutscene frames, dialogue screens, menus and the in-game HUD
- [`reference-screenshots/digital-background/`](reference-screenshots/digital-background/): moodboard
  frames that show off the use of color and visual clutter

## Disclaimer

This is an unofficial fan project and has no affiliation with Bungie. The reference
screenshots belong to their respective owners and are included only to document
what inspired the style. The skill itself describes an aesthetic, and it tells Claude
to make original work without the game's names, logos or assets.
