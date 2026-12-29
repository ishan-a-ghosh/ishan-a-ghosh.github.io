import { expect, test, type Page } from '@playwright/test'

const dashboard = 'https://subwaypulse.streamlit.app/'
const github = 'https://github.com/ishan-a-ghosh/MTA-Demand-Forecasting'
const readme = `${github}/blob/main/README.md`

// Check where a gesture opens a new tab without depending on the remote service.
async function expectTab(page: Page, url: string, activate: () => Promise<void>) {
  await page.context().route(url, (route) => route.fulfill({ status: 200, body: 'OK' }), { times: 1 })
  const [tab] = await Promise.all([page.waitForEvent('popup'), activate()])
  await expect(tab).toHaveURL(url)
  expect(await tab.evaluate(() => window.opener === null)).toBe(true)
  await tab.close()
}

test('Subway Pulse links to the dashboard, repository and project README', async ({ page }) => {
  const requests: string[] = []
  page.on('request', (request) => requests.push(request.url()))
  await page.goto('/projects')
  const entry = page.locator('article').first()
  await expect(entry.locator('h2')).toHaveText('01 / Subway Pulse: MTA Demand Forecasting')
  await expect(entry.locator('li')).toHaveText([/^Live Demo/, /^GitHub/, /^Project Overview/])
  await expect(entry.locator('a')).toHaveCount(5)
  await expect(entry.locator('.project-preview')).toHaveCSS('visibility', 'visible')
  expect(requests.some((url) => url.startsWith(dashboard))).toBe(false)
  for (const [i, target] of [dashboard, dashboard, dashboard, github, readme].entries()) {
    const link = entry.locator('a').nth(i)
    await expect(link).toHaveAttribute('href', target)
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    await expectTab(page, target, () => link.click())
  }
})

test('the color preview wipes in both directions without moving the frame', async ({ page }) => {
  await page.goto('/projects')
  const photo = page.locator('article').first().locator('a.project-photo')
  const preview = photo.locator('.project-preview')
  const mask = preview.locator('..')
  await expect(preview).toHaveCSS('visibility', 'visible')
  await expect(preview).toHaveCSS('filter', 'none')
  await expect(photo.locator('img').first()).toHaveCSS('filter', /grayscale\(1\)/)
  await expect(mask).toHaveCSS('clip-path', /100%/)
  const bounds = await photo.boundingBox()
  await photo.hover()
  await expect(mask).toHaveCSS('clip-path', 'inset(0%)')
  expect(await preview.boundingBox()).toEqual(bounds)
  await page.mouse.move(0, 0)
  await expect(mask).toHaveCSS('clip-path', /100%/)
  expect(await photo.boundingBox()).toEqual(bounds)
})

test('keyboard focus reveals the preview with reduced motion and Enter opens the demo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/projects')
  const photo = page.locator('article').first().locator('a.project-photo')
  const preview = photo.locator('.project-preview')
  await expect(preview).toHaveCSS('visibility', 'visible')
  await page.locator('article').first().locator('h2 a').focus()
  await page.keyboard.press('Shift+Tab')
  await expect(photo).toBeFocused()
  await expect(preview.locator('..')).toHaveCSS('clip-path', 'inset(0%)', { timeout: 400 })
  await expectTab(page, dashboard, () => page.keyboard.press('Enter'))
})

test.describe('touch', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  test('the photograph opens the dashboard in one tap', async ({ page }) => {
    await page.goto('/projects')
    const photo = page.locator('article').first().locator('a.project-photo')
    await expect(photo.locator('.project-preview')).toHaveCSS('visibility', 'visible')
    await expect(photo.locator('.project-preview').locator('..')).toHaveCSS('clip-path', /100%/)
    await expectTab(page, dashboard, () => photo.tap())
  })
})
