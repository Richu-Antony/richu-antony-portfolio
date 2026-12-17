---
name: shadcn-ui
description: Build, customize, and maintain accessible shadcn/ui components in this repository using the configured Base UI primitives, Tailwind CSS v4, and semantic theme tokens. Use for component installation, composition, forms, dialogs, menus, tables, theming, and accessibility.
---

# shadcn/ui + Base UI Skill

## Project defaults

- This repository is configured for shadcn/ui with `style: "base-nova"` and Base UI primitives.
- The Base UI package is `@base-ui/react`. Do not introduce Radix UI versions of components unless explicitly requested or required by an existing dependency.
- The shadcn configuration is in `components.json`; inspect it before adding components.
- Global theme tokens live in `app/globals.css`; shared helpers live in `lib/utils.ts`; UI components belong in `components/ui/`.
- Use pnpm / `pnpm dlx shadcn@latest` for CLI operations.
- Preserve the current charcoal/lime brand palette and both light and dark themes.

## Component workflow

1. Inspect `components.json`, `package.json`, `app/globals.css`, `lib/utils.ts`, and nearby components.
2. Confirm the component's Base UI implementation in the official shadcn docs. APIs can differ from Radix.
3. Prefer adding the official shadcn component source into `components/ui/` with the CLI, for example:
   `pnpm dlx shadcn@latest add button`.
4. Review generated code and dependencies before committing. Do not blindly overwrite customized components or existing theme tokens.
5. Compose feature-specific components from the shared UI primitives; keep business logic outside low-level primitives.
6. Test keyboard interaction, focus management, screen-reader labels, disabled/loading states, and both themes.

## Base UI requirements

- Use the Base UI variant of shadcn component documentation and examples.
- Do not copy Radix-only APIs such as Radix-specific `asChild`, `Slot`, or prop names into Base UI components without checking the Base UI equivalent.
- Follow each component's documented controlled/uncontrolled state API and event signatures.
- Preserve correct portal, overlay, focus trap, dismissal, and nested interaction behavior for dialogs, popovers, menus, and tooltips.
- Use the primitive's semantic roles and accessible naming. Avoid redundant or conflicting ARIA attributes.
- Prefer native HTML semantics when a primitive is unnecessary.

## Styling and theming

- Use the project's semantic CSS variables: background, foreground, card, muted, primary/accent, border, input, ring, and radius tokens.
- Use `cn()` from `@/lib/utils` to merge Tailwind classes when appropriate.
- Keep variants consistent with the Base Nova style and existing design language.
- Do not hard-code light-only or dark-only colors when a semantic token is available.
- Ensure focus, hover, active, selected, invalid, and disabled states are visually distinct.
- Avoid adding a second component library for a component already covered by shadcn/Base UI.

## Accessibility

- Prefer shadcn/Base UI components for complex interactions that need keyboard navigation and focus management.
- Associate labels and descriptions with inputs; show clear validation feedback.
- Ensure dialogs have titles/descriptions and predictable focus restoration.
- Ensure menus, comboboxes, tabs, and listboxes follow their documented keyboard patterns.
- Provide accessible names for icon-only buttons. Decorative icons should be hidden from assistive technology.
- Never remove focus outlines without replacing them with a clear `:focus-visible` treatment.
- Respect reduced-motion preferences and verify color contrast in both themes.

## Documentation and installation

- Official docs: https://ui.shadcn.com/docs
- Base UI component docs: https://ui.shadcn.com/docs/components
- Theming: https://ui.shadcn.com/docs/theming
- Installation: https://ui.shadcn.com/docs/installation
- Component source is copied into this repository; it is owned and can be customized.
- Use the official CLI and registry. Review third-party registry code before installing it.
