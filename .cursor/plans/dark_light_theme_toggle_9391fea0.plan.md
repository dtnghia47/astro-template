---
name: Dark light theme toggle
overview: Add dark/light mode to the Astro blog using CSS custom properties, a `data-theme` attribute on `<html>`, system-preference default, localStorage persistence, and a small Astro toggle in the header — no UI framework required.
todos:
  - id: theme-tokens
    content: Add light/dark CSS custom properties and color-scheme to global.css
    status: completed
  - id: fouc-script
    content: Add inline theme-init script to BaseHead.astro (system pref + localStorage)
    status: completed
  - id: theme-toggle
    content: Create ThemeToggle.astro with accessible button and toggle script
    status: completed
  - id: header-wire
    content: Add ThemeToggle to Header.astro; replace hardcoded white with --surface
    status: completed
  - id: verify-build
    content: Run build and spot-check all pages in light and dark mode
    status: completed
isProject: false
---

# Apply dark/light theme

## Approach

Use **CSS variables + `data-theme` on `<html>`** with a **vanilla Astro component** for the toggle. No Svelte/React — keeps the site zero-JS except for the tiny toggle script, matching the current stack ([`package.json`](package.json)).

```mermaid
flowchart LR
  firstVisit[First visit] --> systemPref["prefers-color-scheme"]
  systemPref --> setAttr["html data-theme=light|dark"]
  savedPref[localStorage theme] --> setAttr
  toggle[ThemeToggle click] --> savedPref
  setAttr --> cssVars["CSS variables in global.css"]
  cssVars --> ui[Header Footer pages]
```

**Default:** system preference on first visit; manual choice saved to `localStorage` under key `theme`.

## 1. Extend theme tokens in [`src/styles/global.css`](src/styles/global.css)

Add semantic tokens alongside existing Bear Blog variables:

- `--surface` — header/card backgrounds (replaces hardcoded `white` in Header)
- Keep existing `--accent`, `--black`, `--gray*`, `--gray-gradient`, `--box-shadow`

Add dark overrides under `[data-theme="dark"]`:

```css
[data-theme="dark"] {
  --accent: #5c7cff;
  --black: 230, 233, 240;
  --gray: 140, 155, 180;
  --gray-light: 40, 44, 55;
  --gray-dark: 200, 205, 215;
  --gray-gradient: rgba(var(--gray-light), 50%), rgb(15, 18, 25);
  --surface: 22, 26, 35;
  --box-shadow: /* darker variant */;
}
```

Set `color-scheme: light dark` on `:root` so native form controls and scrollbars follow the theme.

Update `body` background to use theme-aware gradient tokens (already partially variable-driven).

## 2. Prevent flash of wrong theme in [`src/components/BaseHead.astro`](src/components/BaseHead.astro)

Add an **inline blocking script** (runs before paint on every page that uses `BaseHead`):

```html
<script is:inline>
  (function () {
    const stored = localStorage.getItem("theme");
    const theme =
      stored ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
    document.documentElement.setAttribute("data-theme", theme);
  })();
</script>
```

Place it early in `<head>`, before styles if possible. All routes already include `BaseHead` via pages or [`BlogPost.astro`](src/layouts/BlogPost.astro).

## 3. Create [`src/components/ThemeToggle.astro`](src/components/ThemeToggle.astro)

New component with:

- Accessible `<button>` (`aria-label="Toggle color theme"`)
- Sun/moon icons (inline SVG, `currentColor`)
- Client `<script>` that toggles `data-theme` between `light` / `dark` and writes to `localStorage`
- Scoped styles: icon button, no border, matches header nav sizing

Show sun icon in dark mode (click → light) and moon in light mode (click → dark).

## 4. Wire toggle into [`src/components/Header.astro`](src/components/Header.astro)

- Import and render `<ThemeToggle />` in the nav (between internal links and social links)
- Replace `background: white` with `background: rgb(var(--surface))`
- Fix nav link color to `rgb(var(--black))` (currently `var(--black)` which is invalid for a color value)

## 5. Audit hardcoded colors

Most styles already use CSS variables. Verify these still look correct in dark mode:

| File                                             | Action                                                          |
| ------------------------------------------------ | --------------------------------------------------------------- |
| [`Header.astro`](src/components/Header.astro)    | `--surface` for background                                      |
| [`Footer.astro`](src/components/Footer.astro)    | Already uses `--gray-gradient` / `--gray*` — no change expected |
| [`BlogPost.astro`](src/layouts/BlogPost.astro)   | Uses `rgb(var(--gray-dark))` — inherits dark tokens             |
| [`blog/index.astro`](src/pages/blog/index.astro) | Uses `--black`, `--gray`, `--accent` — inherits dark tokens     |

No page-level `<html>` changes needed; theme is applied via `document.documentElement`.

## 6. Verify

- `npm run build` succeeds
- First visit respects OS dark/light preference
- Toggle persists across page navigation and reload
- No visible flash of light theme on dark-mode first load
- Header, blog list, blog post, about, and home all render correctly in both modes

## Out of scope

- Tailwind or UI framework integration
- Animated theme transitions (can add later with `transition` on `color`/`background`)
- Updating [`auto-attached-pattern.mdc`](.cursor/rules/auto-attached-pattern.mdc) — ThemeToggle is a simple Astro component, not an island framework
