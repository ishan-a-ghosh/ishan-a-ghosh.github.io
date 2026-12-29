# Ishan A. Ghosh · Portfolio

The project root contains `package.json`, `app/`, `components/`, `lib/`, and `public/`. The four Next.js App Router pages use TypeScript, React, Motion and Tailwind CSS. Content edits belong in [lib/data](lib/data/).

## Run locally

Use Node.js 24 and pnpm 12.3.4, the package manager pinned in `package.json`. From this folder, run the following commands.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). To replay the full cover entrance in the same tab, remove the `iag-intro-played` session storage key in the browser's developer tools and reload. Reduced motion follows the operating system preference.

## GitHub Pages

[ishan-a-ghosh.github.io](https://ishan-a-ghosh.github.io/) serves the root of the `main` branch. The editable Next.js project lives on `source`.

Run `pnpm build:pages` on `source` to generate a static site in `out/`. To check it, run `python3 -m http.server 3274 --directory out` and, in another terminal, run `PLAYWRIGHT_BASE_URL=http://127.0.0.1:3274 pnpm test`. The static build uses directory URLs and local images. GitHub Pages supplies the HTTP headers.

To publish updates, push the edits to `source`, then replace the previous build on `main` with the contents of `out/` and push the changes. Include the hidden `.nojekyll` file so GitHub Pages serves the `_next` assets. Keep the `.git` directory intact. A normal `pnpm build` prepares the server version for `pnpm start`.

## Editing the portfolio

### About Me and contact information

1. In [lib/data/site.ts](lib/data/site.ts), replace `biography.lead` with the opening paragraph and the two strings in `biography.paragraphs` with the rest. Keep each paragraph in its own string. Use double quotes around text containing apostrophes.
2. Edit the LinkedIn and GitHub URLs in `socialLinks` to update the footer on every page.
3. Review `siteConfig.description` for the browser and social metadata. The name, line breaks and disciplines also live in `siteConfig`.

### Photographs

The homepage uses grayscale copies of the supplied portrait, Blair Arch and courtyard photographs. The Music page uses a grayscale copy of the supplied oboe photograph. All three projects use the images credited below. The Miscellany photographs are placeholders from the original website archive. Confirm usage rights before publishing. Add new files under `public/images/` and use URLs beginning with `/images/`. Update the alternative text to describe each photograph.

| Location | Configuration | Current source |
| --- | --- | --- |
| Homepage portrait | [photos.ts](lib/data/photos.ts) · `heroPrimary` | `ishan-oboe.jpg` |
| Homepage inset | `heroSecondary` | `blair-arch.jpg` |
| Biography | `aboutDetail` | `courtyard.jpg` |
| Music | `musicOboe` | `oboe-score.png` |
| Miscellany | `miscStack`, back to front | `euro-street.png`, `bicycle.png`, `gothic-hall.png` |
| Projects | [projects.ts](lib/data/projects.ts) · each project's `image` | `subway-train.jpg`, `moselle-sentinel-2.webp`, `eixample.webp` |

The browser applies grayscale. The originals can stay in color. Set `position` to the horizontal and vertical focal point. For example, `'65% 10%'` favors the upper right. The homepage portrait also accepts `tabletPosition`. For a new hero or project image, start with `zoom: 1` and increase it only if you want a tighter crop. Leave light space on the left of the main portrait for the name.

### Projects

Edit the entries in [lib/data/projects.ts](lib/data/projects.ts). The array order sets the number and the side of the image. List the main link first and mark it with `primary: true` so that the title and photograph open the same destination. To add a color preview, set `preview.src` to the local screenshot, `preview.alt` to a description, and `preview.label` to the text for its touch control. Visitors can reveal it by hovering, focusing the photograph with the keyboard or tapping the control below the photo. Omit `preview` to keep the photograph alone.

For a draft link, an empty `href` and `comingSoon: true` keep the label visible and disabled. Other empty links are hidden.

#### Subway Pulse assets

- Project Overview opens the [Subway Pulse README](https://github.com/ishan-a-ghosh/MTA-Demand-Forecasting/blob/main/README.md) on the main branch. The GitHub link opens the repository and Live Demo opens the dashboard.
- [`subway-train.jpg`](public/images/subway-train.jpg) is [Valeriia Neganova’s subway train photograph on Unsplash](https://unsplash.com/photos/a-blurry-photo-of-a-subway-train-passing-by-OdSJbp5zsqM). The [2,000-pixel color download](https://images.unsplash.com/photo-1691269578589-6b9134ca8107?auto=format&fit=crop&w=2000&q=90) is unchanged. CSS applies the monochrome treatment and landscape crop.
- [`subway-pulse.webp`](public/images/subway-pulse.webp) is a lossless Playwright capture of the [live Subway Pulse dashboard](https://subwaypulse.streamlit.app/) with the station map, Times Square predictions and hourly chart. The map credits OpenStreetMap contributors and CARTO. To refresh the preview, capture the loaded dashboard at the same proportions and replace the local file. The preview requires no connection to Streamlit.

#### EuroSAT assets

- [The Moselle River in Germany](public/images/moselle-sentinel-2.webp) contains modified Copernicus Sentinel data (2025). [Sentinel-2B scene S2B_31UGR_20250811_0_L2A](https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_31UGR_20250811_0_L2A) was acquired on August 11, 2025. The image is a 1,370 × 860 pixel crop of the 10 m true-color raster starting at column 8,411 and row 5,274, counting from zero. The website applies grayscale and adjusts brightness and contrast in CSS.
- [Figure 1](public/images/eurosat-classes.webp) comes from page 4 of the project report. It shows the ten EuroSAT classes. The color preview is a lossless WebP.
- GitHub opens [EuroSAT-Comparison](https://github.com/ishan-a-ghosh/EuroSAT-Comparison). The repository contains the cleaned notebook, setup instructions and a list of dependencies.
- The title and photograph open the [poster](public/projects/eurosat/poster.pdf). The [website copy of the report](public/projects/eurosat/final-report.pdf) omits section 7.3 and its external file links. Preserve the authors' credits when updating these files.

#### Beyond the Lease assets

- [The Eixample aerial photograph](public/images/eixample.webp) is a grayscale landscape crop of [Nick Wehrli’s aerial photograph of Barcelona](https://www.pexels.com/photo/aerial-view-of-city-buildings-5282585/). The [Pexels license](https://www.pexels.com/license/) permits editing and website use without attribution.
- [Social Housing Stock](public/images/social-housing-stock.webp) is a lossless WebP of slide 49 with the outer white margins trimmed. The preview keeps the entire graphic visible at every screen size.
- The title and photograph open the [presentation](public/projects/beyond-the-lease/presentation.pdf). The [final report](public/projects/beyond-the-lease/final-report.pdf) has a separate link. Both PDFs are hosted with the site.

### Music

Edit the introduction in `musicBio` in [lib/data/recordings.ts](lib/data/recordings.ts), using one string per paragraph. The mobile shortcut goes to `/music#recordings`. The three performances appear in array order, newest first. Keep each `id` unique. Include the composer, title, date and location. Venue, movement, ensemble and conductor are optional.

- The [Barber excerpt](public/audio/barber-violin-concerto-ii.wav) contains all 74.27 seconds of audio extracted from the supplied concert clip. The player uses a 24 kHz mono WAV with uniform gain of 8× and a [grayscale still](public/images/barber-richardson.webp) from 18 seconds into the performance.
- [Poulenc](https://www.youtube.com/watch?v=D8rFF3dLRo4) and [Goossens](https://www.youtube.com/watch?v=86MZr79eCeY) use `type: 'link'` with a YouTube watch URL in `href` and a channel or event name in `source`. These open in a new tab.

- For YouTube, use `embed: { type: 'youtube', videoId: 'VIDEO_ID' }`. Replace `VIDEO_ID` with the video identifier alone. The player loads when the visitor presses Play. Confirm embedding is allowed on the video.
- For local audio, place a file under `public/audio/` and use `embed: { type: 'audio', src: '/audio/recital.mp3' }`. Visitors start playback with the native controls.
- Set `thumbnail: '/images/poster.jpg'` to override the default YouTube or oboe image. Omit the embed or leave its source empty to display “Recording forthcoming.”

### Miscellany

The page remains available at `/miscellany`. Remove `hidden: true` from its entry in [lib/data/site.ts](lib/data/site.ts) when it is ready to return to the navigation.

Replace the three photographs in `photos.miscStack`. The short “Coming soon.” message lives in [miscellany-canvas.tsx](components/miscellany/miscellany-canvas.tsx). Visitors can tap or press Enter to fan out the stack, press Escape to close it, or drag and release the top photograph.

## Check a production build

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm exec playwright install chromium
pnpm test
```

The browser tests start the production build on port 3210. Use `PLAYWRIGHT_CHROMIUM_PATH` to select an existing Chromium executable or `PLAYWRIGHT_BASE_URL` to exercise a running copy. If the navigation or programme changes, update [tests/portfolio.spec.ts](tests/portfolio.spec.ts) and [tests/music.spec.ts](tests/music.spec.ts).

Run `pnpm start` to serve the production build. Rebuild after content changes. On Vercel, select the directory containing `package.json` as the project root and the Next.js preset. Analytics loads only in a Vercel build. The website requires no content API or database.

## Fonts

[app/fonts](app/fonts/) contains the Latin variable WOFF2 files for Playfair Italic and Source Serif 4 regular and italic, supplied by Fontsource. Keep the accompanying SIL Open Font License files with the fonts. Next.js serves them locally.
