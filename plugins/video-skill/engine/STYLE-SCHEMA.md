# Style schema: what every `styles/<name>/` folder must hold

A style is a folder. Adding one never changes the engine or the skill: drop the folder into `styles/`, run `node tools/check-style.mjs <name>`, and it is ready (DECISIONS.md, Skill phase).

## Folder
```
styles/<name>/
├── style.md          mandatory: the rules (this schema)
├── index.tsx         mandatory: the engine entry, `export default defineStyle({...})` (src/contract.ts)
├── components/       the style's React components (film, type, objects, sound rules)
├── tools/            optional: the style's own scripts (e.g. scene specs → scene data)
├── templates/        optional: starting files for a new video (e.g. film.ts)
├── assets/           optional: fonts or files the style itself owns (never a video's sounds)
└── references/       optional: frame sheets studied while making the style (never the reference video)
```
`index.tsx` declares:
- `name`: the folder name;
- `fps`;
- `formats` (`vertical`, `horizontal`);
- `Component`: renders one film in one format.

A video uses the style through `export default defineVideo({style: '<name>', film})` at the end of its `film.ts`.

## `style.md` front matter (all mandatory)
```yaml
---
name: <folder name>
version: <semver; "-draft" while the style is being created>
status: <starts with "approved" or "draft">
orientations: [vertical, horizontal]
text_directions: [rtl, ltr]       # the directions the style has been checked in
source_reference: <what the style was made from>
---
```
Only a style whose `status` starts with **approved** is offered by the skill and shipped in the plugin.

## `style.md` sections (all mandatory, in this order, numbered as shown)
| Heading | Must say |
|---|---|
| `## Changelog` | one line per version, newest first: what changed and who decided |
| `## 1.` Identity | what a frame looks like at a glance; what the style is not |
| `## 2.` Formats | vertical and horizontal layout: zones, sizes, margins, safe areas |
| `## 3.` Colour | grounds and palette as **roles**, each brand-replaceable or locked; contrast guard |
| `## 4.` Typography | faces, roles, sizes per format, how type is fitted |
| `## 5.` Captions | how the voice-over text appears and how it syncs to word onsets |
| `## 5b.` Scene design | the default rules that fill a scene's spec: layout, sizes, accents, roles, numbers. They are defaults; the storyboard's scene specs decide |
| `## 6.` Objects / visual vocabulary | what may appear and where it comes from (code first, allowed libraries, Icons8 rules); treatment |
| `## 7.` Motion | entrances, idle motion, and which word an action lands on (with offsets) |
| `## 8.` Transitions | the kinds, the rule that picks one, timing windows |
| `## 9.` Timing & sync | onsets, lead-ins, tail after the last word |
| `## 10.` Camera | camera moves, or "none" |
| `## 11.` Sound | music or not; sound roles and when each fires; a brief per role; levels; master |
| `## 12.` Components | each file and what it does, including `index.tsx` |
| `## 13.` Pitfalls | what went wrong while making the style, so it is not repeated |
| `## 14.` Open choices | decisions still open, or settled ones struck through |
| `## 15.` Storyboard template | the table columns and the **scene spec** block for this style (DECISIONS.md: the scene specs are the contract) |

Section titles may say more (`## 8. Transitions: shape morph`); the number and the key word must be there. Extra sections are allowed after §15 or as `Nb.` sub-sections.

## Check
`node tools/check-style.mjs [<name> ...]` checks the folder, `index.tsx`, the front matter and the sections. It exits non-zero when anything is missing. The plugin build refuses an approved style that fails the check.
