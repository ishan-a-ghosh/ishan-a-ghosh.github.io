import { expect, test } from '@playwright/test'

const poster = '/projects/eurosat/poster.pdf'
const report = '/projects/eurosat/final-report.pdf'
const code = 'https://github.com/ishan-a-ghosh/EuroSAT-Comparison'

test('EuroSAT links the title and image to the poster and GitHub to the public repository', async ({ page }) => {
  await page.goto('/projects')
  const row = page.locator('article').nth(1)
  await expect(row.locator('h2')).toHaveText('02 / EuroSAT: Land Cover Classification')
  await expect(row.locator('p')).toContainText('93.5% average test accuracy, but highways')
  await expect(row.locator('li')).toHaveText([/^Poster/, /^GitHub/, /^Final Report/])
  for (const [selector, path] of [
    ['a.project-photo', poster],
    ['h2 a', poster],
    ['li:first-child a', poster],
    ['li:nth-child(2) a', code],
    ['li:last-child a', report],
  ]) {
    const link = row.locator(selector)
    await expect(link).toHaveAttribute('href', path)
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  }
  await page.context().route(code, route => route.fulfill({ status: 200, body: 'OK' }))
  const [tab] = await Promise.all([
    page.waitForEvent('popup'),
    row.getByRole('link', { name: /^GitHub/ }).click(),
  ])
  await expect(tab).toHaveURL(code)
  expect(await tab.evaluate(() => window.opener === null)).toBe(true)
  await tab.close()
  for (const path of [poster, report]) {
    const response = await page.request.get(path)
    expect(response.ok()).toBe(true)
    expect(response.headers()['content-type']).toContain('application/pdf')
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
  }
})

test('EuroSAT switches between a grayscale satellite view and the color figure', async ({ page }) => {
  await page.goto('/projects')
  const row = page.locator('article').nth(1)
  const photo = row.locator('a.project-photo')
  const figure = photo.locator('.project-preview')
  const mask = figure.locator('..')
  await photo.scrollIntoViewIfNeeded()
  await expect(photo.locator('img').first()).toHaveCSS('filter', /grayscale\(1\)/)
  await expect(figure).toHaveAttribute('src', '/images/eurosat-classes.webp')
  await expect(figure).toHaveCSS('filter', 'none')
  await expect(figure).toHaveCSS('visibility', 'visible')
  await expect(mask).toHaveCSS('clip-path', /100%/)
  await photo.hover()
  await expect(mask).toHaveCSS('clip-path', 'inset(0%)')
  expect(await figure.boundingBox()).toEqual(await photo.boundingBox())
  await page.mouse.move(0, 0)
  await expect(mask).toHaveCSS('clip-path', /100%/)
  await row.locator('h2 a').focus()
  await page.keyboard.press('Shift+Tab')
  await expect(photo).toBeFocused()
  await expect(mask).toHaveCSS('clip-path', 'inset(0%)')
})
