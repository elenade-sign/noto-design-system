# Noto Network Design System

The coded version of the Noto Network design system: design tokens and React components,
documented in Storybook and published to GitHub Pages.

- Repo: https://github.com/elenade-sign/noto-design-system
- Live Storybook: https://elenade-sign.github.io/noto-design-system/
- Figma file: https://www.figma.com/design/Q0VVtanNov1R2nHk4WWGlW/Portfolio-2026---Noto-Ds?node-id=3071-2
  (page "Noto Network – Design System", fileKey `Q0VVtanNov1R2nHk4WWGlW`)

## Working with Elena

- Elena is a product designer with almost no coding experience. Explain in plain Italian what you are
  doing and why; avoid jargon or explain it in one line. Chat in **Italian**.
- Everything written into the codebase, Storybook docs and Figma is in **English**.
- She values direct, specific feedback. When the Figma file is inconsistent or you make a choice
  that differs from Figma, say so explicitly and ask, rather than silently deciding.
- Run commands yourself (install, build, git) instead of asking her to. Before a commit, tell her
  what changed in one or two lines.

## Stack

- React 19 + TypeScript, Vite, Storybook 11 (`@storybook/react-vite`, `@storybook/addon-docs`)
- Plain CSS with CSS custom properties. **No Tailwind.**
- Font: Inter via `@fontsource-variable/inter`. Icons: Phosphor (`@phosphor-icons/react`), the same set
  used in Figma ("Icon/…" components are Phosphor icons; size 18 for buttons and fields, 24 navigation,
  40 empty/illustrative states).
- Dark-only UI.

## Commands

- `npm run storybook` — local Storybook on http://localhost:6006
- `npm run build-storybook` — static build (also what CI runs; must pass before every push)
- `npm run tokens` — regenerate `src/tokens/tokens.css` and `tokens.json` from `tokens/figma/*.json`

## Structure

- `tokens/figma/*.json` — raw exports of the Figma variables (primitives, semantic, typography)
- `scripts/build-tokens.mjs` — turns them into `src/tokens/tokens.css` (**generated — never edit by hand**)
- `src/styles/global.css` — font import, tokens, body defaults
- `src/foundations/` — Foundations docs pages (Colors, Typography, Spacing & Radius)
- `src/components/<Name>/` — one folder per component: `<Name>.tsx`, `<Name>.css`, `<Name>.stories.tsx`
- `src/components/index.ts` — exports every component
- `.github/workflows/deploy-storybook.yml` — on push to `main`, builds Storybook and deploys to GitHub Pages

## Tokens

- Two layers: primitives (`--color-plum-800`) and semantic tokens (`--color-bg-surface`).
  **Components use semantic tokens only.** Never hardcode hex values or pixel values that exist as tokens
  (`--spacing-*`, `--radius-*`, `--font-size-*`).
- Text styles: `.text-display`, `.text-h1`…`.text-label` classes and `--text-<style>-size|weight|line-height|letter-spacing`
  variables. Sizes are responsive: mobile < 768px, tablet 768–1279px, desktop ≥ 1280px.
- Figma letter-spacing values are percentages, converted to `em`.
- If a component needs a value that has no token (e.g. the "Button Small" 14px style), use the closest
  primitive and mention it to Elena so she can add it in Figma.

## How to build a component (the method used so far)

1. Find the component set in Figma (node IDs below). Read it with the Figma MCP:
   `get_design_context` (with screenshot) and `get_interaction_context` for hover/press/click behaviour.
   `get_variable_defs` on a child node tells you which token a colour uses.
2. Write `<Name>.tsx` as a real, accessible component (native elements, labels, `aria-*`, keyboard focus).
   Map Figma variants to props (lowercase values), and Figma Hover/Pressed/Focus states to CSS
   `:hover`, `:active`, `:focus-visible` / `:focus-within` — not to props.
3. Write `<Name>.css` with a `nn-<name>` BEM-style class prefix and semantic tokens only.
4. Write `<Name>.stories.tsx`: title `Components/<Name>`, `tags: ['autodocs']`, a short usage description,
   a `Playground` story with controls, a few named examples, and an **"All variants"** story that reproduces
   the Figma component set as a grid (force hover/pressed visually with a `data-state` attribute or a
   docs-only class, since real pseudo-states can't be shown statically).
5. Export it from `src/components/index.ts`.
6. Verify: `npm run build-storybook` passes, then compare the "All variants" story with the Figma screenshot
   (sizes, colours, radii, text). Report every difference you chose to keep.
7. Commit (`Add <Name> component`) and push to `main`, then check that the GitHub Actions run is green.
   If you added a dependency, make sure `package-lock.json` is updated and committed, or CI (`npm ci`) fails.

## Decisions already taken

- **Button**: all variants share the same height (48/40/30px). Figma's outlined Secondary is 2px taller
  because its border adds to the height; in code every variant has a 1px border (transparent when not
  outlined) and padding reduced by 1px. Figma's description says Small = 32px but the frames measure 30px;
  code follows the frames. A keyboard focus ring (`--color-border-focus`) was added (not in Figma).
- **Input**: the focus border is 2px in Figma, which makes the field grow 2px; in code the second pixel is an
  inset box-shadow so the layout doesn't shift. Password values are masked; the eye toggles visibility.
- **Chip**: always a `<button>`; Neutral/Active is a toggle (`aria-pressed`), the parent switches `type` on click
  (Figma prototype: Neutral ↔ Active). Figma's Neutral has no border (32px) while the others have a 1px border
  (34px); in code every type has a 1px border and padding reduced by 1px, so all chips are 32px and don't jump
  when toggled. Disabled exists only for Neutral in Figma; in code any disabled chip uses that look.
  Action glyphs are Phosphor bold at 14px (not one of the documented 18/24/40 sizes).
- **Link**: renders `<a>` with `href`, otherwise a `<button>` styled as a link. Accent hover = darker green
  (`--color-green-500` primitive: no semantic token yet, Elena to add e.g. `text-accent-hover` in Figma; Figma's hover
  frame was identical to default). Inline = white, green on hover, no underline (Elena's decision: the Figma
  description "always underlined" is outdated and should be changed in Figma).
- **Back Link**: `<a>`; circle 28px with a 1.5px border (no token). Arrow is Phosphor arrow-left 16px; its colour
  (icon-secondary → icon-primary on hover) was read from the screenshot, not from Figma variables.
- **Figma MCP limit**: the Starter plan has a low tool-call limit. Batch reads, avoid extra screenshots.

## Components

Done: **Button**, **Input**, **Chip**, **Link**, **Back Link**.

To do, in this order (Figma node IDs of each component set):

1. Controls (frame `3082:512`): Switch `3081:533`, Theme Toggle `3081:544`, Billing Toggle `3081:559`,
   Radio `3098:658`, Checkbox `3098:671`
2. Icons (frame `3094:850`) — map the Figma names to Phosphor icons; probably a thin wrapper, not 50 components
3. Dropdowns & Menus (frame `3088:2368`): Dropdown Field `3080:539`, Dropdown Item `3080:546`, Dropdown `3088:2405`
4. Tabs & Tables (frame `3099:618`): Tab `3099:634`, Table Cell `3099:661`, Table Row `3099:688`
5. Containers (frame `3085:566`): Badge `3085:586`, Logo Tile `3102:700`, Stat Card `3102:729`,
   Progress Bar `3105:837`, Project Card `3085:642`, Payment Option `3100:719`
6. Navigation (frame `3084:493`): Nav Item `3084:515`, Project Menu `3084:536`, Account Button `3084:555`,
   plus the avatar and sidebar/header sets
7. Ranking & Preferences (frame `3092:810`): Rank Badge `3092:824`, Priority Item `3092:849`, Priority Chip `3092:901`

Reference screens in Figma: "Dashboard — Desktop 1440" (`3102:732`) and "Playground — Interazioni" (`3106:2586`),
useful later to assemble example pages from the components.
