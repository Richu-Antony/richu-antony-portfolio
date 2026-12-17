---
name: tailwind-v4
description: Author, refactor, and debug styles using Tailwind CSS v4. Use for responsive layouts, utility classes, CSS-first configuration, theme variables, custom variants, dark mode, animations, and design tokens.
---

# Tailwind CSS v4 Skill

## Project defaults

- This repository uses Tailwind CSS v4 with CSS-first configuration.
- The main stylesheet is `app/globals.css`; inspect it before changing tokens or variants.
- Preserve the existing charcoal/near-black and lime accent palette, plus the established light/dark themes. Do not introduce a new color scheme without an explicit request.
- Use semantic theme variables and existing utilities before adding one-off hard-coded values.

## Tailwind v4 rules

- Import Tailwind with `@import "tailwindcss";`.
- Configure design tokens with top-level `@theme` / `@theme inline` declarations.
- Use regular CSS custom properties in `:root` and theme selectors for runtime values; expose values as Tailwind utilities through `@theme inline` when needed.
- Use CSS-first configuration. Do not create or edit a legacy `tailwind.config.js` unless compatibility requires it and the project explicitly loads it with `@config`.
- Use `@custom-variant` for custom variants such as a data-attribute-driven dark mode. Match the exact theme attribute used by the theme provider.
- Prefer modern v4 CSS features and current official utility syntax. Do not blindly copy v3 configuration or plugin instructions.
- Use arbitrary values sparingly; promote repeated values into reusable tokens.
- Keep class names statically detectable. Do not dynamically concatenate partial utility names; use complete class strings or a clear mapping.
- Use responsive variants mobile-first. Check narrow screens, not only standard device presets.
- Use state variants such as `hover:`, `focus-visible:`, `disabled:`, `aria-*`, and `data-*` when they accurately represent component state.
- Respect `prefers-reduced-motion`; avoid motion that is essential to understanding content.
- Do not use `@apply` as a default abstraction for component styling. Prefer utilities in markup or ordinary CSS for genuinely global behavior.
- Avoid broad selectors that accidentally override component states or light/dark theme colors.

## Theme and component integration

- Prefer semantic tokens such as `bg-background`, `text-foreground`, `border-border`, `bg-card`, and `text-muted-foreground` where configured.
- Keep shadcn semantic tokens and the portfolio's brand colors consistent. The lime accent should remain the primary emphasis color.
- Verify contrast in both light and dark themes after changing a token.
- Avoid duplicating theme definitions in component-level CSS.
- Use `cn()` from `@/lib/utils` to compose conditional classes when appropriate; preserve intentional class precedence.

## Responsive and visual QA

- Check horizontal overflow, text wrapping, touch target sizes, navigation behavior, card stacking, and form layouts at mobile widths.
- Avoid fixed widths/heights where content can vary. Prefer responsive constraints and intrinsic sizing.
- Keep focus indicators visible and ensure hover is not the only interaction cue.
- Verify both themes and reduced-motion behavior after style changes.

## Documentation

Use the official Tailwind CSS v4 documentation:
- https://tailwindcss.com/docs
- https://tailwindcss.com/docs/theme
- https://tailwindcss.com/docs/responsive-design
- https://tailwindcss.com/docs/upgrade-guide

Treat v3-era configuration examples as legacy unless the task specifically concerns migration.
