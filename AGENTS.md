<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# eventcn

- `registry/` is what users install. Blocks can't import `next/*` or `@ui-sdk/*`: they use `@/components/ui`.
- After changing imports or items, run `npm run registry` and commit `registry.json`.
- Blocks use semantic colors and the `event-display` utility, so themes keep working.
- No small uppercase labels above titles, no cards inside cards, touch targets of at least 44px.
