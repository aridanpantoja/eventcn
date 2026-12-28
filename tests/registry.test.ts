import { existsSync, readdirSync, readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

import { blocks } from "@/registry/items.mts"

import registry from "../registry.json"

describe("registry", () => {
  it("points to files that exist", () => {
    const files = registry.items.flatMap((item) =>
      item.files.map(({ path }) => path)
    )
    expect(files.filter((file) => !existsSync(file))).toEqual([])
  })

  it("has no file contents in the index, which the directory requires", () => {
    expect(
      registry.items.some((item) =>
        item.files.some((file) => "content" in file)
      )
    ).toBe(false)
  })

  it.each(blocks.map(({ name }) => name))("has a docs page for %s", (name) => {
    expect(existsSync(`content/docs/blocks/${name}.mdx`)).toBe(true)
  })

  it("keeps blocks free of Next.js and of direct UI SDK imports", () => {
    const folder = "registry/default/components/eventcn"
    const wrong = readdirSync(folder).filter((file) =>
      /from "(next\/|@ui-sdk\/)/.test(readFileSync(`${folder}/${file}`, "utf8"))
    )
    expect(wrong).toEqual([])
  })
})
