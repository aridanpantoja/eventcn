/**
 * Installs every item with the shadcn CLI, as a user would, in new projects:
 *
 * - `next`: each item alone, type-checked.
 * - `next-symposium` and `next-conference`: a template, type-checked and built.
 * - `vite`: every block on one page, type-checked and built.
 *
 *   npm run test:install -- [--folder <folder>] [--only <project>]
 *
 * Projects in `--folder` are reused, which makes later runs faster.
 */
import { execFile } from "node:child_process"
import { createServer } from "node:http"
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import type { AddressInfo } from "node:net"
import { tmpdir } from "node:os"
import path from "node:path"
import { parseArgs, promisify } from "node:util"

import { blocks, templates } from "../registry/items.mts"

const { values } = parseArgs({
  options: { folder: { type: "string" }, only: { type: "string" } },
})
const root = path.resolve(
  values.folder ?? mkdtempSync(path.join(tmpdir(), "eventcn-"))
)
const output = path.join(root, "r")
mkdirSync(root, { recursive: true })

const execute = promisify(execFile)
async function run(cwd: string, command: string, ...args: string[]) {
  try {
    return await execute(command, args, {
      cwd,
      maxBuffer: 1e8,
      env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    })
  } catch (error) {
    const { stdout = "", stderr = "" } = error as {
      stdout?: string
      stderr?: string
    }
    throw new Error(
      `${command} ${args.join(" ")}\n${(stdout + stderr).slice(-3000)}`
    )
  }
}

const server = createServer((request, response) => {
  const file = path.join(output, path.basename(request.url ?? ""))
  if (!existsSync(file)) return response.writeHead(404).end()
  response.setHeader("content-type", "application/json")
  response.end(readFileSync(file))
}).listen(0)
const registry = `http://localhost:${(server.address() as AddressInfo).port}`
await promisify(execFile)("node", ["scripts/build-registry.mts"], {
  env: { ...process.env, REGISTRY_URL: registry, REGISTRY_OUTPUT: output },
})

/** A new project, or the cached one as it was right after `init`. */
async function getProject(name: string, template: string) {
  const cwd = path.join(root, name)
  if (!existsSync(path.join(cwd, "components.json"))) {
    rmSync(cwd, { recursive: true, force: true })
    await run(
      root,
      "npx",
      "shadcn",
      "init",
      "-t",
      template,
      "-b",
      "ui-sdk",
      "-p",
      "nova",
      "-n",
      name,
      "--no-monorepo",
      "-y"
    )
    if (!existsSync(path.join(cwd, ".git"))) await run(cwd, "git", "init", "-q")
    await run(cwd, "git", "add", "-A")
    await run(
      cwd,
      "git",
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@localhost",
      "commit",
      "-qm",
      "init",
      "--allow-empty"
    )
  }
  await reset(cwd)
  return cwd
}

async function reset(cwd: string) {
  await run(cwd, "git", "reset", "-q", "--hard")
  await run(cwd, "git", "clean", "-qfd")
}

const add = (cwd: string, ...names: string[]) =>
  run(
    cwd,
    "npx",
    "shadcn",
    "add",
    "-y",
    "--overwrite",
    ...names.map((name) => `${registry}/${name}.json`)
  )

async function testItems(lane: number, lanes: number) {
  const cwd = await getProject(`next-${lane}`, "next")
  const names = ["event-core", ...blocks.map((block) => block.name)].filter(
    (_, index) => index % lanes === lane
  )
  for (const name of names) {
    await add(cwd, name)
    await run(cwd, "npx", "tsc", "--noEmit")
    console.log(`✓ ${name} alone in Next.js`)
    await reset(cwd)
  }
}

async function testTemplate(name: string) {
  const cwd = await getProject(name.replace("template", "next"), "next")
  await add(cwd, name)
  await run(cwd, "npx", "tsc", "--noEmit")
  await run(cwd, "npx", "next", "build")
  console.log(`✓ ${name} builds in Next.js`)
}

async function testVite() {
  const cwd = await getProject("vite", "vite")
  await add(cwd, ...blocks.map((block) => block.name))
  writeFileSync(
    path.join(cwd, "src/event.config.ts"),
    readFileSync("registry/symposium/lib/event.config.ts", "utf8").replace(
      "@/registry/default/",
      "@/"
    )
  )
  writeFileSync(
    path.join(cwd, "src/App.tsx"),
    readFileSync("scripts/fixtures/all-blocks.tsx", "utf8")
  )
  await run(cwd, "npx", "tsc", "-b")
  await run(cwd, "npx", "vite", "build")
  console.log(`✓ ${blocks.length} blocks build in Vite`)
}

const tests: Record<string, () => Promise<void>> = {
  "next-0": () => testItems(0, 3),
  "next-1": () => testItems(1, 3),
  "next-2": () => testItems(2, 3),
  ...Object.fromEntries(
    templates.map(({ name }) => [name, () => testTemplate(name)])
  ),
  vite: testVite,
}
const results = await Promise.allSettled(
  Object.entries(tests)
    .filter(([name]) => !values.only || name.includes(values.only))
    .map(([, test]) => test())
)
server.close()
if (!values.folder) rmSync(root, { recursive: true, force: true })

const failures = results.filter((result) => result.status === "rejected")
for (const failure of failures) console.error(`✗ ${failure.reason.message}`)
process.exit(failures.length ? 1 : 0)
