<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project conventions

- TypeScript React. Pages use shared UI components from `src/components/<Name>/` where it makes sense; anything specific to one page lives in a private folder next to it (e.g. `src/app/_tuner/`).
- Components aim for 100 lines or fewer. Stretch to 120, or 150 in extreme cases, otherwise split.
- Styling: Tailwind utilities for layout, one CSS module per component for its visuals. Use rem sizes from the 16px base.
- Colours only come from the theme tokens in `src/app/globals.css` (`bg`, `ink`, `ink-muted`, `scrim`, `fill`, `note`, `warning`, `success`). A `[data-theme="dark"]` block there overrides them for the dark theme. Use them as Tailwind classes (`bg-note`) or CSS variables (`var(--color-note)`). Don't hardcode other colours.
- Music maths lives in `src/lib/music.ts`, tuning data in `src/lib/tunings.ts`.
- The design reference is the 1080x1920 Figma mockup (3x a 360px wide phone). The plan is in `docs/plan.md`.
