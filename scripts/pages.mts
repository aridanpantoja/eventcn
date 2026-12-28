import { readdirSync } from "node:fs"

import { blocks } from "../registry/items.mts"

/** `storageKey` is where each part of the site keeps its theme. */
export type CheckedPage = { path: string; storageKey: string }

export function getPages(): CheckedPage[] {
  const docs = readdirSync("content/docs")
    .filter((file) => file.endsWith(".mdx") && file !== "index.mdx")
    .map((file) => `/docs/${file.replace(".mdx", "")}`)

  return [
    ...["/", "/docs", ...docs].map((path) => ({ path, storageKey: "theme" })),
    ...blocks.flatMap(({ name }) => [
      { path: `/docs/blocks/${name}`, storageKey: "theme" },
      { path: `/preview/${name}`, storageKey: "theme" },
    ]),
    ...["", "/programacao", "/submissao", "/edicoes"].map((path) => ({
      path: `/templates/symposium${path}`,
      storageKey: "eventcn-symposium",
    })),
    ...["", "/schedule"].map((path) => ({
      path: `/templates/conference${path}`,
      storageKey: "eventcn-conference",
    })),
  ]
}
