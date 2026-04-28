# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the Project

This is a **zero-build project** — no install step required.

```bash
# Simplest: open directly in browser
start index.html

# Recommended: serve over HTTP (avoids video asset CORS issues)
python -m http.server 8000
# or
npx http-server .
# or
npx live-server
```

There is no build, lint, or test toolchain configured.

## Architecture

A single-page developer tools marketplace built with React 18.3.1 loaded via CDN (no bundler, no `node_modules`). Babel transpiles JSX at runtime in the browser.

**Files:**
- `index.html` — the entire app: HTML, CSS, and all React components in one file
- `tweaks-panel.jsx` — reusable draggable settings panel component, loaded separately
- `architecture.html` — standalone visual diagram page (not docs)
- `hero-bg.mp4` / `hero-bg.png` — hero section background assets

**View routing:** A `view` state variable switches between `'hero'` and `'dashboard'` — no router library used.

**State:** All state managed via `useState` at component level; no global store.

## Key Patterns

### EDITMODE Blocks
Design tokens in `index.html` are wrapped in special comment markers:

```js
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#fff700",
  "secondaryAccent": "#fafafa",
  "density": "comfortable"
}/*EDITMODE-END*/;
```

These markers allow the tweaks panel to serialize and rewrite design tokens on disk. Do not remove or restructure these comment delimiters.

### Tweaks Panel (`tweaks-panel.jsx`)
A draggable floating control panel that communicates with its host page via `postMessage`. It reads the `/*EDITMODE-BEGIN*/.../*EDITMODE-END*/` block and writes updated values back. Contains its own set of reusable input primitives (sliders, color pickers, radio groups, toggles).

### Styling Conventions
All colors are CSS custom properties on `:root`. Semantic variable names: `--bg`, `--surface`, `--text`, `--text2`, `--text3`, `--r`, `--r2`. Dark-mode-first design. Primary accent is `#fff700` (yellow), with violet, green, and orange as secondary accents.

### Mock Data
The `TOOLS` array in `index.html` is demo data. Download flows, auth, and Google OAuth are simulated (non-functional) with animated UI states.
