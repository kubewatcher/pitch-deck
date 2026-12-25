# KubeWatcher pitch deck

The KubeWatcher deck for customers, built with [Slidev](https://sli.dev). It is a static site: `slides.md` holds the slides, `components/` the diagrams and animations, `styles/` the look.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3030
```

Press `o` for the slide overview, `d` to switch between the light and dark theme, `f` for full screen.

## Build it

```bash
pnpm build      # a static site in dist/
pnpm export     # a PDF in dist/kubewatcher-deck.pdf (needs Playwright's Chromium)
```

The repository is set up for Vercel: `vercel.json` has the build command, the output folder and the rewrite that lets a slide address be reloaded.

## What is here

- `slides.md`: every slide and its words.
- `components/`, `layouts/`: the Vue pieces that draw the slides.
- `styles/`: the design tokens and slide styles.
- `public/`: the logo, the customer marks and the dashboard screenshots. The screenshots are taken from sample data, not from a real account.
