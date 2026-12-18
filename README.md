# Noto Network Design System

## Run it

Open Terminal in this folder, then:

1. `npm install` — downloads React, TypeScript and Storybook into this folder (first time, and whenever package.json changes).
2. `npm run storybook` — opens the design system at http://localhost:6006.

To stop Storybook, press Ctrl + C in Terminal.

## Update tokens

1. Replace the JSON files in `tokens/figma/` with a fresh export from Figma.
2. Run `npm run tokens` — this rewrites `src/tokens/tokens.css`. Never edit that file by hand.
