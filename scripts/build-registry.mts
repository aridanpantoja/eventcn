/**
 * Writes `registry.json`, the source registry that the shadcn CLI reads from
 * GitHub, and the static files served from `public/r`.
 *
 * Dependencies come from each file's imports, so they can't go out of date.
 * Set REGISTRY_URL to point the hosted items somewhere else, as the install
 * test does.
 */
import { execFileSync } from "node:child_process"
import {
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import path from "node:path"

import { blocks, templates, type BlockInfo } from "../registry/items.mts"

const GITHUB = "aridanpantoja/eventcn"
const HOMEPAGE = "https://eventcn.vercel.app"
const registryUrl = process.env.REGISTRY_URL ?? `${HOMEPAGE}/r`

type File = { path: string; type: string; target: string }

const core = "event-core"
const coreFiles: File[] = [
  ...["types", "labels", "utils"].map((name) => ({
    path: `registry/default/lib/eventcn/${name}.ts`,
    type: "registry:lib",
    target: `@lib/eventcn/${name}.ts`,
  })),
  ...["use-now", "use-saved-sessions"].map((name) => ({
    path: `registry/default/hooks/eventcn/${name}.ts`,
    type: "registry:hook",
    target: `@hooks/eventcn/${name}.ts`,
  })),
  {
    path: "registry/default/components/eventcn/event-section.tsx",
    type: "registry:component",
    target: "@components/eventcn/event-section.tsx",
  },
]
const coreCss = {
  "@utility event-display": {
    "font-family": "var(--event-display-font, var(--font-sans))",
    "font-weight": "var(--event-display-weight, 700)",
    "letter-spacing": "var(--event-display-tracking, -0.03em)",
    "line-height": "var(--event-display-leading, 1)",
  },
}

function getTemplateFiles(theme: string): File[] {
  const files = readdirSync(`registry/${theme}`, {
    recursive: true,
    withFileTypes: true,
  })
    .filter((entry) => entry.isFile())
    .map((entry) => path.posix.join(entry.parentPath, entry.name))
    .sort()
  return [
    {
      path: "registry/default/components/eventcn/mode-toggle.tsx",
      type: "registry:component",
      target: "@components/eventcn/mode-toggle.tsx",
    },
    ...files.map((file) => {
      const local = file.replace(`registry/${theme}/`, "")
      if (local.startsWith("app/"))
        return { path: file, type: "registry:page", target: local }
      const type = local.endsWith(".css")
        ? "registry:file"
        : local.startsWith("lib/")
          ? "registry:lib"
          : "registry:component"
      return { path: file, type, target: `@${local}` }
    }),
  ]
}

function getImports(files: File[]) {
  const sources = files.flatMap((file) =>
    [
      ...readFileSync(file.path, "utf8").matchAll(/(?:from|import) "([^"]+)"/g),
    ].map((match) => match[1])
  )
  return [...new Set(sources)].sort()
}

function createItem(
  info: BlockInfo,
  files: File[],
  toAddress: (name: string) => string
) {
  const imports = getImports(files)
  const own = new Set(files.map((file) => file.path.replace(/\.tsx?$/, "")))
  const items = new Set<string>()
  const ui = new Set<string>()
  const packages = new Set<string>()

  for (const source of imports) {
    if (source.startsWith("@/registry/")) {
      const file = source.replace("@/", "")
      if (own.has(file)) continue
      const name = path.basename(file)
      const isCore = coreFiles.some((entry) =>
        entry.path.startsWith(`${file}.`)
      )
      if (!isCore && !blocks.some((block) => block.name === name))
        throw new Error(`${info.name} imports ${source}, which no item has.`)
      items.add(isCore ? core : name)
    } else if (source.startsWith("@/components/ui/")) {
      ui.add(path.basename(source))
    } else if (
      !source.startsWith("@/") &&
      !source.startsWith(".") &&
      !/^(react|next)(\/|$)/.test(source)
    ) {
      packages.add(source)
    }
  }

  return {
    name: info.name,
    title: info.title,
    description: info.description,
    ...(packages.size && { dependencies: [...packages] }),
    ...((items.size || ui.size) && {
      registryDependencies: [...ui, ...[...items].map(toAddress)],
    }),
    files,
  }
}

function createRegistry(toAddress: (name: string) => string) {
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "eventcn",
    homepage: HOMEPAGE,
    items: [
      {
        type: "registry:lib",
        ...createItem(
          {
            name: core,
            title: "Core",
            description:
              "Types, labels in English and Portuguese, date helpers and the section every block uses.",
          },
          coreFiles,
          toAddress
        ),
        css: coreCss,
      },
      ...blocks.map((block) => ({
        type: "registry:block",
        ...createItem(
          block,
          [
            {
              path: `registry/default/components/eventcn/${block.name}.tsx`,
              type: "registry:component",
              target: `@components/eventcn/${block.name}.tsx`,
            },
          ],
          toAddress
        ),
        categories: ["events"],
      })),
      ...templates.map((template) => ({
        type: "registry:block",
        ...createItem(
          template,
          getTemplateFiles(template.name.replace("template-", "")),
          toAddress
        ),
        categories: ["events", "templates"],
      })),
    ],
  }
}

const source = createRegistry((name) => `${GITHUB}/${name}`)
writeFileSync("registry.json", JSON.stringify(source, null, 2) + "\n")

// `shadcn build` reads files relative to the working directory, so the
// temporary registry file has to sit in the project.
const folder = mkdtempSync(".registry-")
try {
  const hosted = createRegistry((name) => `${registryUrl}/${name}.json`)
  const file = path.join(folder, "registry.json")
  writeFileSync(file, JSON.stringify(hosted, null, 2))
  execFileSync(
    "npx",
    [
      "shadcn",
      "build",
      file,
      "--output",
      process.env.REGISTRY_OUTPUT ?? "public/r",
    ],
    { stdio: "inherit" }
  )
} finally {
  rmSync(folder, { recursive: true })
}
