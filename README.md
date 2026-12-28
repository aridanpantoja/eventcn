# eventcn

Open source shadcn/ui blocks and templates for event websites, built on [UI SDK](https://ui-sdk.dev) (beta).

- **13 blocks:** hero, countdown, agenda, session detail, speakers, gallery, call for papers, important dates, committee, tickets, venue, sponsors and FAQ.
- **2 templates:** an academic symposium in Portuguese and a two-track conference in English.
- English and Portuguese labels, light and dark themes, keyboard and screen reader support.

## Use it

```bash
npx shadcn@latest init -b ui-sdk
npx shadcn@latest add aridanpantoja/eventcn/event-agenda
```

Blocks are plain React. Templates need Next.js and a new project, because they replace `app/page.tsx`:

```bash
npx shadcn@latest add aridanpantoja/eventcn/template-symposium
```

Then change `lib/event.config.ts`.

## Work on it

```bash
npm install
npm run dev
```

| Folder | What's there |
| ------ | ------------ |
| `registry/default` | The blocks and their core |
| `registry/symposium`, `registry/conference` | The templates |
| `registry/items.mts` | Names and descriptions |
| `content/docs`, `examples` | Docs and previews |

`npm run registry` rebuilds `registry.json` and `public/r`. Dependencies come from the imports in each file.

| Check | Command |
| ----- | ------- |
| Types, lint, tests | `npm run typecheck`, `npm run lint`, `npm test` |
| Accessibility and layout, with the site running | `npm run test:pages` |
| Dialogs and touch, with the site running | `npm run test:interactions` |
| Installing every item in new projects | `npm run test:install` |

## Credits

Inspired by the website I made for a computing symposium in 2023. The events, people and organizations in the templates are made up. The gallery photos come from Wikimedia Commons and are credited in the viewer.

MIT License.
