# ⛵ ARGO

**A simple roadmap-style planner for game development.** Dark theme, golden accents, zero setup — one HTML file you open in any browser.

> Named after the ship of the Argonauts that carried the **Golden Fleece**:
> the roadmap is the voyage, the stages are the legs of the journey, the gold is the Fleece.
> Logo: **Α** (alpha). *Felix altera Argo* — for when you restart a project.

## Usage

**As a web page:** double-click `argo.html`. No install, no server, works offline.

**As a desktop app (Electron):**

```bash
# one-time setup (requires Node.js LTS from https://nodejs.org)
npm install

# run the app
npm start

# build a Windows .exe (portable + installer, in dist/)
npm run dist

# OR: build only the unpacked app folder (fast, no installer)
npm run dir
```

Note: the Electron app stores its data in `%APPDATA%/argo`, separate from the browser version. Use **Export/Import** to move data between the two.

## Features

| Feature | Details |
|---|---|
| **Boards** | Tabs in the header, one per project. Add / delete (✕ on tab, in-app confirmation modal, last board protected). |
| **Lists / Stages** | Click-to-rename columns (e.g. Preproduction → Prototype → Production → Launch). Drag whole lists to reorder — drop on left/right half of a target for before/after placement. |
| **Cards** | Drag & drop between lists (works into empty lists, precise drop position); click to edit title, description. |
| **Checklists** | Per card, with live progress bar + done counter on the card. |
| **Tags** | Named tags (emoji symbol + name + color) on cards **and stages**. 🏷 Tags button opens the manager: create/edit/delete with live usage counts; deleting strips the tag everywhere (undoable). Card editor toggles chips; card faces show up to 3 chips + "+n"; stage headers show chips with a 🏷 edit button. Seeded with 8 game-dev tags (Idea, Bug, Critical, Blocked, Risk, Ready, Polish, Later). |
| **Roadmap view** | Toggle Board ⇄ Roadmap: stages as a journey timeline with golden progress rings. |
| **Persistence** | Auto-saves to browser `localStorage` on every change. |
| **Undo / Redo** | `Ctrl+Z` undo, `Ctrl+Shift+Z` / `Ctrl+Y` redo — 25-step history. Deletes, moves, renames, edits and imports are undoable; live-typed description text is never snapshotted. |
| **Backup** | Export / Import full JSON backup from the header. |
| **Custom dialogs** | All prompts & confirmations are in-app modals — no native `prompt()`/`confirm()` anywhere (Electron doesn't support `prompt()`). |

## Design

- **Palette:** dark charcoal `#0e0f11` background, layered surfaces `#16181c` / `#1d2026`, antique gold `#f0b429` accent (restrained, not distracting), soft gold `#f5cf6b` for emphasis, red `#e05c5c` only for destructive actions.
- **Typography:** system font stack, letter-spaced logo.
- **Style:** subtle 1px borders, 12px radii, minimal chrome, no clutter. Dashed borders = "add" affordances. Destructive actions use a red `.btn.danger` in modals.
- **Icon:** `argoicon.ico` (256×256) — browser tab favicon, Electron window icon, and embedded in the built .exe.
- **Interactions:** drag cards between lists (Y-position insertion), drag lists to reorder (X-position insertion, gold target highlight), click-to-rename list titles, ESC closes modals, `Ctrl+Z` / `Ctrl+Shift+Z` / `Ctrl+Y` undo-redo, toasts for feedback.
- **Modals:** promise-based `askText()` / `askConfirm()` reuse one overlay — Enter confirms, Esc/backdrop cancels.

## Tech

- **Single file** (`argo.html`, ~27 KB): vanilla HTML + CSS + JS. No frameworks, no build step, no runtime dependencies.
- **Desktop wrapper:** Electron (`main.js` + `package.json`) with `argoicon.ico`; built with electron-builder (`npm run dist` for installers, `npm run dir` for a portable `dist/win-unpacked/` folder).
- **Data model:** `boards[] → lists[] → cards[] → checklist[]`; each card has `title`, `desc`, `tagIds[]`, `checklist[]`; lists also carry `tagIds[]`. A root-level `tags[]` library (`{id, name, symbol, color}`) is referenced by both. Legacy `labels[]` palette indices migrate to per-index colored "Label N" tags.
- **Storage:** versioned `localStorage` — key `argo_data_v3` with a `version` field and a `migrate()` map; legacy `argo_data_v1`/`argo_data_v2` data is auto-migrated on first load. Saved on every mutation. Import replaces state after validation (and migrates).
- Ships pre-seeded with a sample game-dev board; delete it when starting a real project.

## Roadmap (ideas)

- Move a list between boards
- Card due dates / priorities
- Optional file-based saving (survives browser data clears)
