export const site = {
  name: "eventcn",
  description:
    "Open source shadcn/ui blocks and templates for event websites, built on UI SDK.",
  url: "https://eventcn.vercel.app",
  github: "https://github.com/aridanpantoja/eventcn",
}

export function getAddCommand(name: string) {
  return `npx shadcn@latest add ${site.url}/r/${name}.json`
}
