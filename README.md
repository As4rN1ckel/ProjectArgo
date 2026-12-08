# ⛵ ARGO

**A simple roadmap-style planner for game development.** Dark theme, golden accents, zero setup — one HTML file you open in any browser.

> Named after the ship of the Argonauts that carried the **Golden Fleece**:
> the roadmap is the voyage, the milestones are the legs of the journey, the gold is the Fleece.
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
| **Projects** | Each project ("workspace") owns its boards **and** its own tag library. Switch from the dropdown next to the logo — active one highlighted, and switching is navigation only (never touches the undo stack). Delete (red entry) confirms naming the project; the last project is protected ("Keep at least one project"). |
| **New Project** | ＋ dialog (from the project switcher) with two radio-style option cards — **◆ Example Project** (ready-made game-dev flow: Planned → To Do → In Progress → Review → Complete, 8 tagged sample cards, partially-done checklists, markdown-lite descriptions, plus a "Welcome to ARGO — delete me" walkthrough card) or **○ Empty Project** (blank workspace, one empty board). Then asks for a name (empty = "Untitled Project"). Starting one never destroys an existing project. |
| **Boards** | Tabs in the header, one per board within the active project. Add (＋ button beside the tabs) / delete (✕ on tab, in-app confirmation modal, last board protected). |
| **Lists / Stages** | Click-to-rename columns (e.g. Preproduction → Prototype → Production → Launch). Drag whole lists to reorder — drop on left/right half of a target for before/after placement. |
| **Cards** | Drag & drop between lists **and within a list** (works into empty lists, precise drop position); click to edit title, description. |
| **Markdown-lite descriptions** | Card descriptions render a minimal markdown subset — `**bold**`, `*italic*`, `` `code` ``, “- ” bullet lists (consecutive lines group into one list), blank line = paragraph break, and bare URLs auto-link (gold, new tab). Text is HTML-escaped **before** rendering, so raw HTML like `<script>` shows as literal text and never executes. The card editor has a taller description box plus a quiet **Preview** toggle (live-rendered pane under the textarea, off by default); card faces show a 3-line clamped preview — cards without a description look exactly as before. Roadmap view is unaffected (titles only). |
| **Checklists** | Per card, with live progress bar + done counter on the card. **Drag items to reorder** (gold outline on the target, undoable); add/toggle/delete unaffected. |
| **Tags** | Named tags (emoji symbol + name + color) on cards **and stages**. ⋯ menu → Tag manager opens the manager: create/edit/delete with live usage counts; deleting strips the tag everywhere (undoable). Card editor toggles chips; card faces show up to 3 chips + "+n"; stage headers show chips (the stage ⋯ menu links the tag picker). Each project carries its own copy of the 8-tag game-dev library (Idea, Bug, Critical, Blocked, Risk, Ready, Polish, Later) — projects never share tags. |
| **Milestones** | Each board carries a **MILESTONES strip** — a second, fixed row under the Kanban with a dashed ＋ Milestone add button. Chips show title, optional short desc, and **always-derived progress** — "3/5 · 60%" (done cards / linked cards, gold mini-bar; muted "—" when nothing is linked). Assign from the card editor's Milestone picker (same chip pattern as tags, plus "None" — max one milestone per card); linked cards show a subtle `◆ Milestone name` chip on the face. Click a chip to filter the board to its linked cards (click again or ✕ to clear). Click-to-rename inline, ⋯ menu → Edit… (title + desc) / Delete — delete confirms the unlink via in-app modal and is undoable; deleting a milestone **unlinks** its cards, never removes them. |
| **Search / Filter** | Live search box in the header (placeholder "Search… ( / )"): matches card titles, descriptions, checklist items and tag names, case-insensitive. Click tag chips in the filter row (or the 🔍 toggles in the tag manager) to filter by tag, or a milestone chip (◆) to filter to its linked cards — text + tags combine (AND between filters, OR within tags). Non-matching cards hide, matches highlight in soft gold `<mark>`, lists show filtered/total counts, and a "N of M cards" counter with a Clear button appears while filtering. Drag & drop is blocked with a toast while a filter is active. | 
| **Roadmap view** | Toggle Board ⇄ Roadmap — the board is how work flows, the roadmap is **what we ship**: the milestone journey. One stop per milestone (board order) with a golden progress ring showing derived percentage and linked-card counts; honors the active filter; friendly empty state points back to the MILESTONES strip. |
| **Persistence** | Auto-saves to browser `localStorage` on every change. |
| **Keyboard shortcuts** | `/` focus search · `n` new card (hovered list, else first) · `v` toggle Board/Roadmap · `←`/`→` switch board tabs · `Ctrl+Z` / `Ctrl+Shift+Z` / `Ctrl+Y` undo-redo · `?` help overlay · `Esc` close menu/modal / clear search & filters. Single-key shortcuts are inert while typing, with a modal or ⋯ menu open; `?` (or the ⋯ menu → Shortcuts help) opens the same help. |
| **Undo / Redo** | `Ctrl+Z` undo, `Ctrl+Shift+Z` / `Ctrl+Y` redo — 25-step history. Deletes, moves, renames, edits and imports are undoable; live-typed description text is never snapshotted. |
| **Backup** | Export / Import from the header ⋯ menu — **one project per JSON file** (the file embeds the project name and format version). Import replaces the current project after an in-app confirmation and is undoable; every other project is untouched. |
| **⋯ menus** | Header ⋯ (far right) holds secondary actions only: Import · Export · Tag manager · Shortcuts help — New board lives on the ＋ button beside the tabs, New Project in the project switcher (no duplicates). Per-card ⋯ (revealed on hover): Delete card. Per-list ⋯: Edit stage tags · Delete list. Per-milestone ⋯: Edit… · Delete. Destructive entries are red, confirm via in-app modal, and stay undoable. Menus close on outside click, Esc, or scroll. |
| **Custom dialogs** | All prompts & confirmations are in-app modals — no native `prompt()`/`confirm()` anywhere (Electron doesn't support `prompt()`). |

## Design

- **Palette:** dark charcoal `#0e0f11` background, layered surfaces `#16181c` / `#1d2026`, antique gold `#f0b429` accent (restrained, not distracting), soft gold `#f5cf6b` for emphasis, red `#e05c5c` only for destructive actions.
- **Typography:** system font stack, letter-spaced logo.
- **Style:** subtle 1px borders, 12px radii, minimal chrome, no clutter. Dashed borders = "add" affordances. Destructive actions use a red `.btn.danger` in modals.
- **Icon:** `argoicon.ico` (256×256) — browser tab favicon, Electron window icon, and embedded in the built .exe.
- **Interactions:** the board is **two fixed rows** — the Kanban on top, the MILESTONES strip below. Drag cards between lists (Y-position insertion), drag lists to reorder from anywhere in the list head (X-position insertion, gold target highlight), click-to-rename list and milestone titles, full keyboard shortcuts (`?` opens the in-app help overlay listing them all), toasts for feedback. Cards lift softly on hover (`0 2px 8px` shadow) and moves between slots animate with a light ~150ms FLIP (transform-only, no bounce). Search/filter state is transient — never persisted, and the filter bar stays hidden when unused.
- **Modals:** promise-based `askText()` / `askConfirm()` reuse one overlay — Enter confirms, Esc/backdrop cancels.

## Tech

- **Single file** (`argo.html`, ~84 KB): vanilla HTML + CSS + JS. No frameworks, no build step, no runtime dependencies. Markdown rendering is a tiny escape-first regex pass (`md()`), not a library — no data-model change, so stored data stays untouched.
- **Desktop wrapper:** Electron (`main.js` + `package.json`) with `argoicon.ico`; built with electron-builder (`npm run dist` for installers, `npm run dir` for a portable `dist/win-unpacked/` folder).
- **Data model:** `workspaces[] → boards[] → lists[] → cards[] → checklist[]`. Each card has `title`, `desc`, `tagIds[]`, `checklist[]`, and `milestoneId: null | id` (**max one milestone per card**); lists also carry `tagIds[]`; each board carries `milestones[]` (`{id, title, desc}`) — lightweight containers whose progress is **always derived** from linked cards (done / linked), never stored. Every workspace is self-contained: its own `tags[]` library (`{id, name, symbol, color}`) and `active` board pointer. The root state carries `version: 5`, the `workspaces[]` array and `activeWorkspace`.
- **Storage:** `localStorage` under one key, `argo_data_v5` — plain JSON, read as-is. Saved on every mutation. No migration from v4: older data never loads — a "Data format updated — starting fresh" toast announces the clean start. Import replaces the current project after validating the file shape (`version: 5` plus one well-formed workspace).
- First launch seeds one default project ("My Project") with the classic starter board. The richer demo lives in **New Project → Example Project** — keep it, or delete it whenever you like.

## Tests

Plain Node, zero dependencies — each `test-*.js` boots the real `argo.html` script in a `vm` context against a minimal DOM stub and drives it directly:

```bash
node test-menus.js       # ⋯ menu open/close behavior + delete/undo flows
node test-workspaces.js  # projects: create/switch/delete, fresh-start toast, export/import round-trip
node test-milestones.js  # milestone CRUD + assignment + derived-progress math, unlink-on-delete, journey view
```
