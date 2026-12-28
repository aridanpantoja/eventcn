/** Photographs the template home pages for the site: `npm run posters`. */
import { chromium } from "playwright"
import sharp from "sharp"

const url = process.argv[2] ?? "http://localhost:3000"
const browser = await chromium.launch({ channel: "chrome" })
for (const [name, theme] of [
  ["symposium", "light"],
  ["conference", "dark"],
]) {
  const context = await browser.newContext({
    viewport: { width: 1120, height: 1400 },
    deviceScaleFactor: 1.5,
    reducedMotion: "reduce",
  })
  await context.addInitScript(
    ([key, value]) => localStorage.setItem(key, value),
    [`eventcn-${name}`, theme]
  )
  const page = await context.newPage()
  await page.goto(`${url}/templates/${name}`)
  await page.evaluate(() => document.fonts.ready)
  await sharp(await page.screenshot())
    .webp({ quality: 82 })
    .toFile(`public/posters/${name}.webp`)
  await context.close()
}
await browser.close()
