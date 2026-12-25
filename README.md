# KubeWatcher pitch decks

Two decks built with [Slidev](https://sli.dev), served as one static site:

| Route | Deck | Source |
|---|---|---|
| `/customers/` | For teams that run Kubernetes (the default: `/` redirects here) | `slides.md` |
| `/investors/` | For investors | `investor.md` |

`components/` holds the diagrams and animations, `layouts/` the slide layouts, `styles/` the look.

## Run it

```bash
pnpm install
pnpm dev             # customers: http://localhost:3030/customers/
pnpm dev:investors   # investors: http://localhost:3031/investors/
```

Press `o` for the slide overview, `d` to switch between the light and dark theme, `f` for full screen.

## Build it

```bash
pnpm build             # both decks into dist/customers and dist/investors
pnpm export            # a PDF of the customer deck (needs Playwright's Chromium)
pnpm export:investors  # a PDF of the investor deck
```

Each deck is built with its own base path (`--base /customers/`, `--base /investors/`), so images in a component use `import.meta.env.BASE_URL`, not a bare `/`.

The repository is set up for Vercel: `vercel.json` has the build command, the output folder, the redirect from `/`, and the rewrite that lets a slide address be reloaded.

## What is here

- `slides.md`, `investor.md`: every slide and its words.
- `public/`: the logo, the customer marks and the dashboard screenshots. The screenshots are taken from sample data, not from a real account.
