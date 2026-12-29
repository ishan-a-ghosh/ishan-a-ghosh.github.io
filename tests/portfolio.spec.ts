import { test, expect } from '@playwright/test'

const widths = [
  [320, 690],
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 650],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
]

for (const route of ['/', '/projects', '/music', '/miscellany']) {
  test(`layout, navigation and images on ${route}`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    await expect(page.locator('nav a')).toHaveText(['About Me', 'Projects', 'Music'])
    const current = page.locator('nav a[aria-current="page"]')
    if (route === '/miscellany') {
      await expect(current).toHaveCount(0)
      await expect(page.locator('header')).toContainText('04')
    } else {
      await expect(current).toHaveAttribute('href', route === '/' ? '/' : new RegExp(`^${route}/?$`))
    }
    await expect(page.locator('a[href="#"]')).toHaveCount(0)
    await expect(page.locator('h1')).toHaveCount(1)
    const links = page.locator('footer ul a')
    await expect(page.locator('#about a')).toHaveCount(0)
    await expect(page.locator('footer ul li')).toHaveText([/^LinkedIn/, /^GitHub/])
    await expect(links.first()).toHaveAttribute('href', 'https://www.linkedin.com/in/ishan-a-ghosh/')
    await expect(links.last()).toHaveAttribute('href', 'https://github.com/ishan-a-ghosh')
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('target', '_blank')
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
    for (const [width, height] of widths) {
      await page.setViewportSize({ width, height })
      const layout = () =>
        page.evaluate(async () => {
          await new Promise(requestAnimationFrame)
          const nav = document.querySelector('header')!.getBoundingClientRect()
          const heading = document.querySelector('h1')!.getBoundingClientRect()
          const links = [...document.querySelectorAll('nav a')].map((a) => a.getBoundingClientRect())
          return {
            overflow: document.documentElement.scrollWidth > innerWidth,
            titleFits: heading.right <= innerWidth + 1 && heading.left >= 0 && heading.top >= nav.bottom - 1,
            navFits: links.every(
              (link, i) =>
                link.width > 0 && (innerWidth >= 768 || link.height >= 44) && link.right <= innerWidth && (!i || link.left > links[i - 1].right),
            ),
          }
        })
      await expect
        .poll(layout, { message: route + ' at ' + width })
        .toEqual({ overflow: false, titleFits: true, navFits: true })
    }
    for (const image of await page.locator('main img:visible').all()) {
      await image.scrollIntoViewIfNeeded()
      await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
    }
    expect(errors).toEqual([])
  })
}

test('cover, biography and browser history', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.cover-subtitle p')).toHaveCSS('opacity', '1')
  expect(await page.evaluate(() => sessionStorage.getItem('iag-intro-played'))).toBe('1')
  await page.getByRole('button', { name: 'Scroll to the biography' }).click()
  await expect(page.locator('#about')).toBeFocused()
  await expect(page.locator('#about-heading')).toBeInViewport()
  await page.getByRole('button', { name: 'Back to top' }).click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
  await page.getByRole('navigation').getByRole('link', { name: 'Projects' }).click()
  await expect(page).toHaveURL(/\/projects\/?$/)
  await expect(page.locator('article:nth-of-type(2) h2')).toHaveCSS('opacity', '1')
  await page.goBack()
  await expect(page.locator('header')).toHaveAttribute('data-path', '/')
  await page.goForward()
  await expect(page.locator('header')).toHaveAttribute('data-path', '/projects')
  await expect(page.locator('header')).toHaveCount(1)
})

test('mobile navigation and single-open recording panels', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/projects')
  await page.getByRole('navigation').getByRole('link', { name: 'Music' }).click()
  const buttons = page.locator('h2 button')
  await expect(buttons).toHaveCount(3)
  await page.getByRole('link', { name: 'Jump to recordings' }).click()
  await expect(page.locator('#recordings')).toBeFocused()
  await expect(buttons.first()).toBeInViewport()
  await buttons.first().click()
  await expect(buttons.first()).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('audio')).toHaveJSProperty('paused', true)
  await expect(page.locator('iframe[src*="youtube"]')).toHaveCount(0)
  await buttons.nth(1).press('Enter')
  await expect(buttons.first()).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('audio')).toHaveCount(0)
  await expect(page.locator('[role=region][aria-hidden=false]')).toHaveCount(1)
  await buttons.nth(1).press('Space')
  await expect(page.locator('[role=region][aria-hidden=false]')).toHaveCount(0)
})

test('photograph fan works from the keyboard', async ({ page }) => {
  await page.goto('/miscellany')
  const stack = page.getByRole('button', { name: 'Fan out photographs' })
  await stack.press('Enter')
  await expect(stack).toHaveAttribute('aria-pressed', 'true')
  await stack.press('Escape')
  await expect(stack).toHaveAttribute('aria-pressed', 'false')
})

test('the cover photograph magnifies within a fixed frame', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.cover-subtitle p')).toHaveCSS('opacity', '1')
  const frame = page.locator('.cover-portrait')
  const portrait = frame.locator('img')
  const original = await frame.boundingBox()
  await page.mouse.move(970, 380)
  await expect(portrait).toHaveCSS('scale', '1.05')
  expect((await frame.boundingBox())?.width).toBe(original?.width)
  await page.mouse.move(920, 30)
  await expect(portrait).toHaveCSS('scale', 'none')
})

test('project photos and titles agree with the first link and reveal on keyboard focus', async ({ page }) => {
  await page.goto('/projects')
  await expect(page.locator('.project-toggle:visible')).toHaveCount(0)
  const names = ['Live Demo', 'Poster', 'Presentation']
  for (const [i, label] of names.entries()) {
    const article = page.locator('article').nth(i)
    const photo = article.locator('.project-photo')
    const first = article.locator('ul a').first()
    await expect(first).toContainText(label)
    const href = await first.getAttribute('href')
    expect(href).toBeTruthy()
    await expect(photo).toHaveAttribute('href', href!)
    await expect(article.locator('h2 a')).toHaveAttribute('href', href!)
    await expect(photo).toHaveAttribute('target', '_blank')
    await photo.focus()
    await expect(photo.locator('.project-wipe')).toHaveCSS('clip-path', 'inset(0%)')
    await page.keyboard.press('Tab')
    await expect(article.locator('h2 a')).toBeFocused()
  }
})

test.describe('touch previews', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })

  test('the figure buttons show and restore each photo without following the link', async ({ page }) => {
    await page.goto('/projects')
    for (const [i, name] of ['Show map', 'Show samples', 'Show chart'].entries()) {
      const article = page.locator('article').nth(i)
      const toggle = article.getByRole('button')
      const wipe = article.locator('.project-wipe')
      await expect(toggle).toContainText(name)
      await expect(toggle).toHaveCSS('height', '44px')
      await toggle.tap()
      await expect(toggle).toContainText('Show photo')
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await expect(wipe).toHaveCSS('clip-path', 'inset(0%)')
      await toggle.tap()
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(wipe).toHaveCSS('clip-path', 'inset(0% 100% 0% 0%)')
      await expect(page).toHaveURL(/\/projects\/?$/)
    }
    for (const width of [320, 390, 768, 1024]) {
      await page.setViewportSize({ width, height: 900 })
      await expect(page.locator('.project-toggle:visible')).toHaveCount(3)
      for (const row of await page.locator('.project-links').all()) {
        await expect(row).toHaveCSS('height', '44px')
        for (const link of await row.locator('a').all()) {
          expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44)
        }
      }
    }
  })
})
