## 2026-11-05 Adjusting the design on screen

Use the design settings at the bottom right of the site to change color, corners, font, size, spacing, background, shadow and brightness. Saved defaults do not hide direct edits to theme.css; only options you explicitly select override their variables. Resetting the design removes your selections and follows the original design file again. The brightness mode is kept after a reset.

The downloaded theme.css contains the base design and your selected light/dark variables. Replace src/theme.css in the runnable ZIP with it, or import it from the main CSS of an existing project. Each example still needs its TSX, frame, CSS, JSON and dependencies, and this does not replace a real API connection. Code areas keep a monospace font for readability. The UI offers the free web fonts Pretendard (default), SUIT, Noto Sans KR and Noto Serif KR. The web font declarations and SIL OFL notice are part of theme.css and stay in copies, downloads and runnable ZIPs. Font files load from the original CDN when needed, so the first use requires internet access; if loading fails, a system font is used.

# Change the design in one file

The source of the shared design is **src/theme.css**. The official site and the 153 downloadable ZIPs use this file. Installed blocks do not install it; they follow your project's shadcn theme. Layout, content, data and behavior are managed in TSX.

## Make your first design change

1. Start the project and open the browser. Use npm run dev in either the repository or a runnable ZIP. Windows also supports npm.cmd.
2. Open src/theme.css. Under :root, find Usually, start by editing these base settings.
3. Change --theme-primary-light: #171717; to --theme-primary-light: #1d4ed8; and save.
4. Check that default buttons turn blue. If another gallery color is selected, switch it back to Default.
5. Change --theme-radius: 8px; to 12px for rounder shared corners. Choose Theme default in the gallery.
6. Change --theme-control-height: 36px; to 44px to update default button, input, and select heights together.

Keep a copy before editing or review changes in Git for easy rollback. Do not edit public/theme.css, public/r/*.json, or dist directly: generation commands overwrite them.

## What can I change?

| Desired change | Setting in src/theme.css | Default |
| --- | --- | --- |
| Default light-mode accent | --theme-primary-light | #171717 |
| Default dark-mode accent | --theme-primary-dark | #fafafa |
| Text on accent backgrounds | --theme-primary-text-light / dark | #fafafa / #171717 |
| Font / code font | --theme-font-family / mono | Font lists in the file |
| Base font size | --theme-font-size | 14px |
| Spacing scale | --theme-space-unit | 4px |
| Corners / borders | --theme-radius / border-width | 8px / 1px |
| Default input/button height | --theme-control-height | 36px |
| Control/card/popup shadows | --theme-control-shadow / card-shadow / popup-shadow | Shadow values in the file |
| Background/text/border colors | --background / foreground / border etc. | Set separately in :root and .dark |
| Gallery color presets | --theme-accent-0…4-light / dark | Palette in the file |

Spacing scales from a 4px base and font sizes from a 14px base. Setting spacing to 4.25px turns an original 16px gap into 17px. Small and large buttons scale relative to the base height; checkboxes, radios, and switches also follow the control size.

Detailed screen colors and shadows are also collected in this file's palette. Status, chart, and decorative colors serve different roles, so changing the main accent does not recolor everything identically. Edit those palette values here when needed. In dark mode, check .dark backgrounds/text and contrast against both accent colors.

## Add to an existing project

This file targets Tailwind CSS v4. Follow the usage guide for your existing project's Tailwind configuration and shared UI dependencies.

You do not need this step if you already have a shadcn theme. Blocks inherit its colors, backgrounds, corners and fonts, and load spacing and text scales directly from `nfunction-tokens.css` (generated from theme.css). Follow the steps below only for a new project without a theme, or when you choose the NFunction default theme yourself.

1. Install it with `timetwomo-saas-ui add saas-ui-theme`, or download the shared design file and save it as src/theme.css in your project.
2. Add @import "./theme.css"; once after the Tailwind import in your main CSS. If the main file is src/app/globals.css, use @import "../theme.css"; to match the actual location.
3. Import the main CSS once from the app entry file. Runnable ZIPs already do this.
4. Later duplicate variables in :root, .dark, or @theme may take precedence. Review duplicates and merge them according to your project's design rules.

The registry item targets src/theme.css. In a project without src, inspect the installation result, move the file if needed, and adjust its import. Compare your theme edits before allowing a reinstall to overwrite them.

Copy theme CSS provides the shared source plus selected colors and corners. Save the complete content as theme.css and import it once from your main stylesheet. Your application controls dark mode through the .dark class.

## How the files relate

- src/theme.css: the editable shared design source, Tailwind mappings, and default control sizing.
- src/components/saas-ui-lab/nfunction-tokens.css: helper tokens for blocks. Generated from theme.css; do not edit it directly.
- src/styles.css: Tailwind/theme imports and application base styles.
- Screen-specific CSS: layout using theme variables, for example padding: var(--space-16).
- src/components/ui/*.tsx: basic structure, state, and accessibility for Button, Input, Select, and other controls.
- Learning/complete-example TSX: component composition, data, and user behavior.
- src/lib/theme-preferences.ts: gallery selections. Actual colors and base corners reference CSS variables.
- public/theme.css, public/r/*.json, and runnable ZIPs: distribution files generated from source.

## Scope and things to verify

Ordinary changes to colors, fonts, spacing, corners, shadows, and control sizes need no TSX edits. Element order, new menus/fields, data flow, and API integration require TSX work. Explicit per-screen dimensions, component props, data values such as progress, and responsive breakpoints remain local settings. Not every number uses a single scale.

After substantial font, text-size, or control-height changes, check long headings, popups, and calendars at 320px, 375px, and desktop widths. Shared variables do not automatically rearrange every possible design.

## Adding new components

Reuse existing shared UI first and use semantic classes such as text-foreground, bg-primary, and rounded-lg. In screen CSS, use --space-N for spacing, --font-N for font size, and --radius for corners. Add a role-based variable to theme.css when a new design value is needed. Do not repeat new color literals or fixed corner sizes throughout TSX.

## Generation and checks

- npm run starter:build: generate the public theme and runnable ZIPs.
- npm run build: build the registry, ZIPs, and full local app.
- npm run build:gallery: build the gallery without account features.
- npm test: automated checks, including distribution/source parity.
- npm run test:theme-ui: edit only the theme file and verify screen changes. It temporarily modifies and restores src/theme.css; do not run alongside other builds or browser checks.
- npm run test:ui: run the existing feature browser suite.

Each ZIP is independent. Editing one ZIP's theme does not automatically update other ZIPs or the source repository.

## 2026-11-05 More accent colors

There are 12 accent colors. The original numbers 0–6 (default, violet, blue, green, rose, orange, teal) are kept, and slate, indigo, sky, red and amber were added as 7–11. Each color's light and dark values are defined as --theme-accent-N-light/dark, and theme-preferences.ts only references CSS variables. Unit tests check that default and hover button text contrast is at least 4.5:1, and a real browser confirms 4.5:1 for default buttons and 3:1 for focus color against the background. The shared theme.css, downloads, runnable ZIPs and Registry use the same color definitions.
