/**
 * Opens every page at 375 and 1440 px, light and dark, against a running
 * server. Fails on serious axe violations, sideways scroll or page errors.
 *
 *   npm run build && npm start &
 *   npm run test:pages -- [--shots <folder>] [--only <text>]
 */
import { mkdirSync } from "node:fs"
import { parseArgs } from "node:util"
import { AxeBuilder } from "@axe-core/playwright"
import { chromium } from "playwright"

import { getPages } from "./pages.mts"

const { values } = parseArgs({
  options: {
    url: { type: "string", default: "http://localhost:3000" },
    shots: { type: "string" },
    only: { type: "string" },
  },
})
if (values.shots) mkdirSync(values.shots, { recursive: true })

const jobs = getPages()
  .filter((page) => !values.only || page.path.includes(values.only))
  .flatMap((page) =>
    [375, 1440].flatMap((width) =>
      (["light", "dark"] as const).map((theme) => ({ ...page, width, theme }))
    )
  )
const browser = await chromium.launch({ channel: "chrome" })
const problems: string[] = []
const total = jobs.length

async function run() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const { path, storageKey, width, theme } = job
    const name = `${path} ${width} ${theme}`
    const context = await browser.newContext({
      viewport: { width, height: width === 375 ? 812 : 900 },
      reducedMotion: "reduce",
    })
    await context.addInitScript(
      ([key, value]) => localStorage.setItem(key, value),
      [storageKey, theme]
    )
    const page = await context.newPage()
    page.on("pageerror", (error) => problems.push(`${name}: ${error.message}`))
    page.on("console", (message) => {
      if (
        message.type() === "error" &&
        !message.text().includes("Failed to load resource")
      )
        problems.push(`${name}: ${message.text().slice(0, 300)}`)
    })
    try {
      const response = await page.goto(values.url + path, { waitUntil: "load" })
      if (!response?.ok()) problems.push(`${name}: HTTP ${response?.status()}`)
      await page.evaluate(() => document.fonts.ready)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth
      )
      if (overflow > 0) problems.push(`${name}: scrolls ${overflow}px sideways`)
      const { violations } = await new AxeBuilder({ page }).analyze()
      for (const { id, impact, nodes } of violations) {
        if (impact !== "serious" && impact !== "critical") continue
        problems.push(
          `${name}: ${id} (${nodes.length}) ${nodes[0].target.join(" ")} ${nodes[0].any[0]?.message ?? ""}`
        )
      }
      if (values.shots) {
        await page.screenshot({
          path: `${values.shots}/${path.slice(1).replace(/\//g, "_") || "home"}-${width}-${theme}.png`,
          fullPage: true,
        })
      }
    } catch (error) {
      problems.push(`${name}: ${String(error).slice(0, 200)}`)
    }
    await context.close()
  }
}

await Promise.all(Array.from({ length: 9 }, run))
await browser.close()
console.log(problems.join("\n") || "No problems.")
console.log(`${total} views checked, ${problems.length} problems.`)
process.exit(problems.length ? 1 : 0)
