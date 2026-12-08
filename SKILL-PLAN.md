# Skill plan (phase 10): `video-skill` plugin (approved 2026-12-08; built, see the end)

_2026-12-08 · decisions taken with the user are in DECISIONS.md ("Skill phase")._

## What it does
You pick an **approved style** and an orientation, give a **script and a voice-over** (and optionally a brand), and the skill takes the video from timing to a mastered 1080p MP4, stopping for your approval at each stage. First version: **make a video** only. New styles are still made by hand, following the style schema below.

## How you get it
- A **private GitHub repo** made from this folder. It is a Claude Code **plugin marketplace** holding one plugin, `video-skill`.
- Install on any Mac:
  ```
  /plugin marketplace add <you>/<repo>
  /plugin install video-skill@video-skill
  ```
  A private repo needs GitHub access on that Mac (`gh auth login`, then `gh auth setup-git`).
- Run it with `/video-skill:make-video`, or just ask for a video in an approved style.

## Repo layout
```
Video Skill/                          ← this folder = the repo = your development workspace
├── .claude-plugin/marketplace.json   ← marketplace "video-skill", one plugin
├── plugins/video-skill/              ← the plugin (BUILT, not hand-edited)
│   ├── .claude-plugin/plugin.json    ← name, version (bumped on every release)
│   ├── skills/make-video/
│   │   ├── SKILL.md                  ← the workflow + approval gates (< 500 lines)
│   │   ├── storyboard.md, sound.md, review.md   ← detail it loads when needed
│   │   └── scripts/doctor.sh         ← checks node, ffmpeg, whisper-cli + model, python3, MCPs
│   ├── engine/                       ← the Remotion project template (src/, tools/, package.json + lockfile, configs)
│   ├── styles/kinetic-editorial/     ← only styles whose style.md says "approved"
│   ├── STYLE-SCHEMA.md               ← the mandatory style.md structure
│   └── examples/dental-kinetic/      ← the approved pilot: storyboard with scene specs, film.ts, timing, sfx + manifest
├── styles/, brands/, videos/, src/, tools/   ← development stays exactly where it is today
└── tools/build-plugin.mjs            ← copies engine + approved styles + example into plugins/video-skill/
```
**Why a build step:** the installed plugin is a copy in Claude's cache and can't reach files outside its folder. Building it from this workspace keeps a single source of truth (today's folders). It also lets "approved only" be a filter at build time: `pictogram-motion` stays here and ships once its style.md says approved.

## Where videos are made (the workspace)
The plugin can't render inside its own cache folder. On first use the skill asks where your **video workspace** goes (default `~/Videos/video-workspace`). It then:
1. copies `engine/` and the approved styles there;
2. runs `npm ci`;
3. creates `brands/` and `videos/`.

After a plugin update, it offers to refresh the styles and engine in the workspace. A video records the style version it used, so it can always be re-rendered. Your brand kits live in the workspace. To carry the dental brand along, the build can include `brands/dental-n` (private repo, so that's allowed).

## Engine changes (so a new style needs no core edit)
- **Style contract:** each style folder exports one `index.ts`, its `StyleEntry`:
  - name;
  - the film component;
  - supported formats;
  - its sound roles;
  - how stills are picked.
- **Generated registry:** `tools/register.mjs` scans `styles/*/index.ts` and `videos/*/film.ts` and writes `src/registry.gen.ts`. `Root.tsx` becomes generic: one composition per film and format, from that registry. Today it is hand-written per style.
- **Style check:** `tools/check-style.mjs` refuses a style whose style.md misses a mandatory section, version, status or changelog.

## Mandatory `style.md` structure (STYLE-SCHEMA.md)
Front matter:
- `name`
- `version`
- `status` (draft / approved)
- `orientations`
- `text_directions`
- `source_reference`

Sections, taken from what both styles already share:

| § | Section | Must say |
|---|---|---|
| — | Changelog | one line per version |
| 1 | Identity | what a frame looks like; what the style is not |
| 2 | Formats | vertical + horizontal layout (zones, sizes, margins) |
| 3 | Colour | roles, each brand-replaceable or locked; contrast guard |
| 4 | Typography | faces, roles, sizes per format |
| 5 | Captions / type on screen | how the VO text appears, word sync |
| 6 | Scene design rules | layout, sizes, accents, which words get which role (the defaults that fill the scene specs) |
| 7 | Visual vocabulary & sources | objects, code first, Icons8 rules |
| 8 | Motion & actions | entrances, idle, which word an action lands on |
| 9 | Transitions | kinds, rule for choosing, windows |
| 10 | Timing & sync | onsets, tail |
| 11 | Sound | rules, roles, brief per role, levels, master |
| 12 | Components | the files and what each does (the engine contract) |
| 13 | Pitfalls | — |
| 14 | Storyboard template | the scene-spec format for this style |
| 15 | Open choices | — |

`kinetic-editorial` is renumbered to this order; pictogram-motion follows when it is finished. Content doesn't change.

## The `make-video` workflow (each ✋ = stop for your approval)
1. **Doctor + workspace** (first run only): check the tools; set up the workspace.
2. **Inputs:**
   - Choose the style (only approved styles are listed).
   - Choose the orientation.
   - Give the script and the VO file.
   - Optionally give a brand. A missing logo means an SVG logo made once in code (DECISIONS).
3. **Timing:** ffmpeg → whisper-cli → `align.py` → `refine_onsets.py` → `captions.py`.
4. ✋ **Storyboard:** the table plus a **scene spec block per scene**, filled in from the style's rules (the contract).
5. ✋ **Keyframes:** stills of the scenes you want to see, with a contact sheet. Corrections go into the scene specs.
6. ✋ **Motion draft:** 540p, VO only.
7. ✋ **Sound:**
   - pick SFX per role from the Soundza MCP;
   - add peaks;
   - check levels;
   - render a 540p draft.
8. **Final:** 1080p render, master to −14 LUFS / ≤ −1 dBTP, and a log entry in the video folder.

## Requirements on a Mac that installs it
- Node 20+
- ffmpeg
- whisper.cpp `whisper-cli` + the `ggml-large-v3-turbo-q5_0` model
- python3 (standard library only)
- Soundza MCP (sound stage)
- Icons8 MCP (optional)

The plugin can't install these. The doctor step lists what is missing and how to get it.

## Git
- `git init` here, with a `.gitignore` that leaves out:
  - `node_modules/`
  - renders (`drafts/`, keyframe PNGs, `*.mp4`)
  - all test video folders except the pilot
- Sound files and Icons8 PNGs stay in the repo, which is allowed because it's private.
- **Pushing is your call:** I'll prepare the repo and commit locally. You create the private GitHub repo (or tell me its name), and I push only when you say so.

## Build order
1. Engine: style contract, generated registry, generic Root. Check that every existing video still renders the same (pilot stills pixel-identical).
2. STYLE-SCHEMA.md + `check-style.mjs`; renumber kinetic-editorial.
3. `make-video` SKILL.md + reference files + doctor.
4. `build-plugin.mjs`, marketplace.json, plugin.json; run `claude plugin validate`.
5. **Test:** install the plugin from the local marketplace into a fresh workspace and make a short video end to end. Use a short new script (your choice of topic) or the pilot's first 3 scenes.
6. ✋ You approve; then git init, commit, and push when you say.

## Built (2026-12-08)
| Step | Result |
|---|---|
| 1. Engine | `src/contract.ts` (`defineStyle`, `defineVideo`), `tools/register.mjs` → `src/registry.gen.ts`, generic `Root.tsx`. Every existing composition renders identically: **30 / 30 stills pixel-identical** before vs after. |
| 2. Schema | `STYLE-SCHEMA.md` + `tools/check-style.mjs`. **Changed from the plan:** the numbering both styles already use is kept (1–13, 5b, 14 open choices, 15 storyboard template), so no "§" reference in code, reports or storyboards breaks. kinetic-editorial → 0.7.1 passes; pictogram-motion fails (draft: no 5b/14/15, front matter incomplete). |
| + | **Added:** `styles/kinetic-editorial/tools/specs.mjs` + `components/specs.ts` build the film's scenes from the storyboard's scene specs, so the specs really are the contract (pilot back with 0 differences); `tools/scene-frames.mjs` (one still per scene), `templates/film.ts`, and engine tools `new-video.mjs`, `timing.sh`, `contact-sheet.py` (ffmpeg only). |
| 3. Skill | `skill/make-video/`: `SKILL.md` (stages 0–7, approval gates), `storyboard.md`, `render.md`, `sound.md`, `scripts/doctor.sh`, `scripts/setup-workspace.sh`. |
| 4. Plugin | `tools/build-plugin.mjs` → `plugins/video-skill/` (5.5 MB: skill, engine, kinetic-editorial, dental-n brand, the pilot as `examples/dental-kinetic`); `.claude-plugin/marketplace.json`. `claude plugin validate` passes for both. |
| 5. Test | Fresh workspace from the built plugin. Doctor OK, the example renders identically to the pilot (3 / 3 stills). A new 3-scene video (the pilot's first 8 s) went through every stage: scaffold → timing (16 / 16 words) → storyboard + specs → stills → sound kit → 540p draft → 1080p final, mastered −14.1 LUFS / −1.5 dBTP. Two bugs found and fixed: title text turned black (`fromSpecs` wrote `color: undefined`), and `--update` reinstalled the packages every time (it wiped Remotion's Chrome). **Not tested:** loading the skill inside a Claude session (the CLI on this Mac is signed out), and the Soundza download step (the test reused the example's kit). |
| 6. Git | approved 2026-12-09: repo initialised (branch `main`), first commit `9fa5793` (202 files; renders, `node_modules` and test videos left out). Pushed 2026-12-09 to the private repo https://github.com/WalidCherifi31/video-skill (`main`). |
