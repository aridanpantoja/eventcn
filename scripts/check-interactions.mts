/**
 * Uses the dialogs in a real browser, against a running server: focus, Escape,
 * swipe, saved sessions and the calendar file.
 */
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

import { chromium } from "playwright"

const url = process.argv[2] ?? "http://localhost:3000"
const browser = await chromium.launch({ channel: "chrome" })
const TIMEOUT = 6000

async function checkAgenda() {
  const page = await browser.newPage({ timezoneId: "Asia/Tokyo" })
  page.setDefaultTimeout(TIMEOUT)
  await page.goto(`${url}/templates/conference/schedule`)
  const title = page.getByRole("button", {
    name: "Forms people finish",
    exact: true,
  })
  await title.click()
  const dialog = page.getByRole("dialog", { name: "Forms people finish" })
  await dialog.waitFor()
  for (let press = 0; press < 5; press++) {
    await page.keyboard.press("Tab")
    assert(
      await dialog.evaluate((node) => node.contains(document.activeElement)),
      "focus leaves the dialog"
    )
  }
  await page.keyboard.press("Escape")
  await dialog.waitFor({ state: "hidden" })
  assert(
    await title.evaluate((node) => node === document.activeElement),
    "focus doesn't return to the session"
  )

  await page
    .getByRole("button", { name: "Save Drawing letters in the browser" })
    .click()
  await page
    .getByRole("button", { name: "Save Where your sixteen milliseconds go" })
    .click()
  await page.reload()
  // Saved sessions come from localStorage, so they show up after hydration.
  const overlaps = page.getByText("Overlaps with")
  await overlaps.nth(1).waitFor()
  assert.equal(await overlaps.count(), 2)

  const download = page.waitForEvent("download")
  await page.getByRole("button", { name: "Export saved" }).click()
  const file = await download
  assert.equal(file.suggestedFilename(), "overlap-2027.ics")
  assert.equal(
    readFileSync(await file.path(), "utf8").match(/BEGIN:VEVENT/g)?.length,
    2
  )

  await page.getByRole("switch").click()
  await page.getByText("Times in Asia/Tokyo").waitFor()
  await page.close()
}

async function checkGallery() {
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
  })
  const page = await context.newPage()
  page.setDefaultTimeout(TIMEOUT)
  await page.goto(`${url}/templates/symposium/edicoes`)
  const photo = page.getByRole("button", { name: /^Abrir foto/ }).nth(1)
  await photo.tap()
  const dialog = page.getByRole("dialog")
  await dialog.getByText("2 de 8").waitFor()

  const client = await context.newCDPSession(page)
  const touch = (type: string, x?: number) =>
    client.send("Input.dispatchTouchEvent", {
      type: type as "touchStart",
      touchPoints: x === undefined ? [] : [{ x, y: 400 }],
    })
  await touch("touchStart", 300)
  for (const x of [250, 200, 150, 100]) await touch("touchMove", x)
  await touch("touchEnd")
  await dialog.getByText("3 de 8").waitFor({ timeout: 3000 })

  const box = await dialog.boundingBox()
  assert.deepEqual([box?.x, box?.y, box?.width, box?.height], [0, 0, 375, 812])
  await page.keyboard.press("Escape")
  await dialog.waitFor({ state: "hidden" })
  assert(
    await photo.evaluate((node) => node === document.activeElement),
    "focus doesn't return to the photo"
  )
  await context.close()
}

const results = await Promise.allSettled([checkAgenda(), checkGallery()])
await browser.close()
results.forEach((result, index) => {
  const name = ["Agenda", "Gallery"][index]
  if (result.status === "fulfilled") console.log(`✓ ${name}`)
  else console.error(`✗ ${name}: ${result.reason}`)
})
process.exit(results.every(({ status }) => status === "fulfilled") ? 0 : 1)
