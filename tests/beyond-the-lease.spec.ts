import { expect, test } from '@playwright/test'

const presentation = '/projects/beyond-the-lease/presentation.pdf'
const report = '/projects/beyond-the-lease/final-report.pdf'

test('Beyond the Lease opens the presentation from the title and photo and offers both PDFs', async ({ page }) => {
  await page.goto('/projects')
  const row = page.locator('article').nth(2)
  await expect(row.locator('h2')).toHaveText('03 / Beyond the Lease: Barcelona Housing Policy')
  await expect(row.locator('li')).toHaveText([/^Presentation/, /^Final Report/])
  for (const [selector, path] of [
    ['a.project-photo', presentation],
    ['h2 a', presentation],
    ['li:first-child a', presentation],
    ['li:last-child a', report],
  ]) {
    const link = row.locator(selector)
    await expect(link).toHaveAttribute('href', path)
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  }
  for (const path of [presentation, report]) {
    const response = await page.request.head(path)
    expect(response.ok()).toBe(true)
    expect(response.headers()['content-type']).toContain('application/pdf')
  }
})

test('Eixample photo reveals the full housing slide on hover and keyboard focus', async ({ page }) => {
  await page.goto('/projects')
  const row = page.locator('article').nth(2)
  const photo = row.locator('a.project-photo')
  const slide = photo.locator('.project-preview')
  const mask = slide.locator('..')
  await photo.scrollIntoViewIfNeeded()
  await expect(photo.locator('img').first()).toHaveAttribute('src', '/images/eixample.webp')
  await expect(photo).toHaveText('')
  await expect(slide).toHaveAttribute('src', '/images/social-housing-stock.webp')
  await expect(slide).toHaveCSS('visibility', 'visible')
  await expect(slide).toHaveCSS('object-fit', 'contain')
  await expect(mask).toHaveCSS('clip-path', /100%/)
  await photo.hover()
  await expect(mask).toHaveCSS('clip-path', 'inset(0%)')
  await page.mouse.move(0, 0)
  await expect(mask).toHaveCSS('clip-path', /100%/)
  await row.locator('h2 a').focus()
  await page.keyboard.press('Shift+Tab')
  await expect(photo).toBeFocused()
  await expect(mask).toHaveCSS('clip-path', 'inset(0%)')
})
