import { expect, test } from '@playwright/test'
import { musicBio, recordings } from '../lib/data/recordings'

test('each performance places its venue and city on one line below the date', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/music')
  await page.evaluate(() => document.fonts.ready)
  for (const width of [320, 375, 390, 768, 1280, 1586]) {
    await page.setViewportSize({ width, height: 900 })
    for (const recording of recordings) {
      const date = page.getByText(recording.date, { exact: true })
      const details = await date.evaluate((element) => {
        const place = element.nextElementSibling!
        const dateBox = element.getBoundingClientRect()
        const placeBox = place.getBoundingClientRect()
        return {
          below: placeBox.top >= dateBox.bottom,
          singleLine: placeBox.height <= parseFloat(getComputedStyle(place).lineHeight) + 1,
          text: place.textContent,
        }
      })
      expect(details, recording.id + ' at ' + width).toEqual({
        below: true,
        singleLine: true,
        text: [recording.venue, recording.location].filter(Boolean).join(', '),
      })
    }
  }
})

test('the music biography stays above the oboe photograph at each breakpoint', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/music')
  await page.evaluate(() => document.fonts.ready)
  const bio = page.locator('main [data-field] p')
  await expect(bio).toHaveText(musicBio)
  await expect(bio.first()).toHaveCSS('font-style', 'normal')
  for (const [width, height] of [[320, 690], [390, 844], [768, 1024], [1280, 650], [1586, 992]]) {
    await page.setViewportSize({ width, height })
    const bottom = await bio.last().evaluate((el) => el.getBoundingClientRect().bottom)
    const top = await page.locator('main [data-field] .group').evaluate((el) => el.getBoundingClientRect().top)
    expect(bottom).toBeLessThan(top)
  }
})

test('the three performances appear newest first with the concert details', async ({ page }) => {
  await page.goto('/music')
  const entries = page.locator('h2 button')
  await expect(entries).toHaveCount(3)
  await expect(entries).toContainText(['Samuel Barber', 'Francis Poulenc', 'Eugène Goossens'])
  await expect(entries).toContainText(['February 28, 2026', 'December 5, 2025', 'April 27, 2024'])
  await expect(entries).toContainText(['Richardson Auditorium at Alexander Hall', 'McAlpin Hall at Woolworth Music Center', 'Portland, OR'])
  await expect(entries.first()).toContainText('Princeton University Orchestra')
  await expect(entries.first()).toContainText('Michael Pratt, conductor')
  await expect(entries.first()).toContainText('II. Andante')
  await expect(entries.nth(1)).toContainText('I. Presto')
  await expect(entries.last()).toContainText('Oboe Concerto')
  await expect(entries.last()).not.toContainText(/movement|mvt|\bI\./i)
})

test('the Barber excerpt plays on request with the concert still and stops when closed', async ({ page }) => {
  await page.goto('/music')
  await expect(page.locator('audio')).toHaveCount(0)
  await page.locator('#barber-trigger').click()
  const poster = page.locator('#barber-panel img')
  await expect.poll(() => poster.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  const audio = page.locator('audio')
  await expect(audio).toHaveJSProperty('paused', true)
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.duration)).toBeCloseTo(74.274, 2)
  const player = await audio.elementHandle()
  await audio.evaluate((el: HTMLAudioElement) => el.play())
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.currentTime)).toBeGreaterThan(0.1)
  await page.locator('#poulenc-trigger').click()
  await expect(audio).toHaveCount(0)
  await expect.poll(() => player?.evaluate((el) => (el as HTMLAudioElement).paused)).toBe(true)
})

test('Poulenc and Goossens open the correct YouTube performances in a separate tab', async ({ page }) => {
  await page.goto('/music')
  for (const [id, videoId] of [['poulenc', 'D8rFF3dLRo4'], ['goossens', '86MZr79eCeY']]) {
    const url = 'https://www.youtube.com/watch?v=' + videoId
    await page.locator('#' + id + '-trigger').click()
    const link = page.getByRole('link', { name: /Watch on YouTube/ })
    await expect(link).toHaveAttribute('href', url)
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    await page.context().route(url, (route) => route.fulfill({ status: 200, body: 'OK' }))
    const [tab] = await Promise.all([page.waitForEvent('popup'), link.click()])
    await expect(tab).toHaveURL(url)
    await tab.close()
  }
})
