---
name: nextjs
description: Build, review, and optimize this repository's Next.js App Router application. Use for routes, layouts, metadata, Server and Client Components, data fetching, caching, forms, navigation, images, fonts, and deployment-related Next.js changes.
---

# Next.js App Router Skill

## Project defaults

- This repository uses Next.js App Router, TypeScript, React, and pnpm.
- Prefer the current Next.js version already declared in `package.json`. Do not downgrade or upgrade framework versions unless requested.
- Use the `app/` directory and existing aliases/conventions. Keep the existing portfolio design, content, light/dark theme, and charcoal/lime identity unless the task explicitly asks to change them.
- Use pnpm for package installation and scripts.

## Required workflow

1. Inspect `package.json`, relevant route/layout files, shared components, styles, and configuration before editing.
2. Identify the installed Next.js major version. Check the matching official documentation when an API may have changed; do not assume older examples still apply.
3. Make the smallest coherent change. Reuse existing components and design tokens.
4. Run available checks such as `pnpm lint`, `pnpm typecheck`, and `pnpm build` when scripts exist. Never claim a check passed unless it was run and its result is known.
5. For deployment changes, verify the actual deployment state before calling it live.

## Architecture rules

- Prefer React Server Components by default. Add `"use client"` only for browser APIs, state, effects, event handlers, or client-only libraries.
- Keep client boundaries as small and low in the component tree as practical. Do not convert an entire page/layout to a Client Component to support one interactive control.
- Keep secrets, privileged operations, and server-only dependencies out of client bundles. Validate untrusted input at server boundaries.
- Use Server Actions or Route Handlers for the appropriate server interaction; follow the current Next.js docs for the installed version.
- Keep data fetching close to the component that needs it, avoid duplicate requests, and handle loading, empty, error, and not-found states intentionally.
- Use the current caching and revalidation APIs deliberately. Do not assume all fetches are cached or uncached; verify version-specific defaults.
- Use `next/link` for internal navigation and `next/image` for optimized images when appropriate. Provide meaningful alt text; use empty alt text for decorative images.
- Use `next/font` for local or Google font optimization where appropriate. Avoid unnecessary font weights and preloads.
- Keep metadata in the Metadata API (`metadata` or `generateMetadata`) and use file-based metadata routes for icons, sitemap, and robots where suitable.
- Use semantic HTML, keyboard-operable controls, visible focus states, and reduced-motion support.
- Avoid hydration mismatches: do not render browser-only values during server rendering without a mounted/consistent strategy.
- Keep route handlers and server actions typed, validated, and appropriately authorized.

## Performance and quality

- Minimize client JavaScript and avoid unnecessary dependencies.
- Avoid waterfalls in independent server data requests; parallelize independent work where appropriate.
- Use dynamic imports only when they provide a real loading/performance benefit.
- Avoid layout shift: reserve image/media dimensions and avoid late-loading layout changes.
- Do not add arbitrary memoization. Use memoization when profiling or component behavior justifies it.
- Preserve responsive behavior at narrow mobile widths, tablet, and desktop.

## Documentation

Use official documentation as the source of truth:
- https://nextjs.org/docs
- https://nextjs.org/docs/app
- https://nextjs.org/learn/react-foundations/server-and-client-components

When documentation and an old code example conflict, follow the docs for the installed Next.js version.
