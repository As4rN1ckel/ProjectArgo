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

`npm run dir` outputs a ready-to-run app in `dist/win-unpacked/` — just run `ARGO.exe` from there, or copy the folder anywhere (e.g. a USB stick). Great for quick testing and portable use.

Note: the Electron app stores its data in `%APPDATA%/argo`, separate from the browser version. Use **Export/Import** to move data between the two.

## Features

| Feature | Details |
|---|---|
| **Boards** | Tabs in the header, one per project. Add / delete (✕ on tab, confirmation, last board protected). |
| **Lists / Stages** | Renameable columns (e.g. Preproduction → Prototype → Production → Launch). Drag to reorder. |
| **Cards** | Drag & drop between lists; click to edit title, description. |
| **Checklists** | Per card, with live progress bar + done counter on the card. |
| **Labels / Colors** | 8-color palette, toggleable per card. |
| **Roadmap view** | Toggle Board ⇄ Roadmap: stages as a journey timeline with golden progress rings. |
| **Persistence** | Auto-saves to browser `localStorage` on every change. |
| **Backup** | Export / Import full JSON backup from the header. |

## Design

- **Palette:** dark charcoal `#0e0f11` background, layered surfaces `#16181c` / `#1d2026`, antique gold `#f0b429` accent (restrained, not distracting), soft gold `#f5cf6b` for emphasis, red `#e05c5c` only for destructive actions.
- **Typography:** system font stack, letter-spaced logo.
- **Style:** subtle 1px borders, 12px radii, minimal chrome, no clutter. Dashed borders = "add" affordances.
- **Interactions:** drag cards between lists, drag lists to reorder, ESC closes modals, toasts for feedback.

## Tech

- **Single file** (`argo.html`, ~23 KB): vanilla HTML + CSS + JS. No frameworks, no build step, no dependencies.
- **Desktop wrapper:** Electron (`main.js` + `package.json`), built with electron-builder.
- **Data model:** `boards[] → lists[] → cards[] → checklist[]`; each card has `title`, `desc`, `labels[]` (palette indices).
- **Storage:** `localStorage` key `argo_data_v1`, saved on every mutation. Import replaces state after validation.
- Ships pre-seeded with a sample game-dev board; delete it when starting a real project.

## Roadmap (ideas)

- Move a list between boards
- Card due dates / priorities
- Optional file-based saving (survives browser data clears)
