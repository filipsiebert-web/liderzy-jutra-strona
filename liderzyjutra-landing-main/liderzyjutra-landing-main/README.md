# Liderzy Jutra — landing

Landing page for **Liderzy Jutra**, a nationwide Polish educational project that prepares
students (grades 7–8 and secondary school) for the AI era — free on-site workshops delivered
by trained young leaders, a free LMS platform, and a Discord community.

Static site built with Astro 7 + Tailwind CSS v4. No backend: forms post to Web3Forms.

See [PRODUCT.md](./PRODUCT.md) for audiences, positioning, and content constraints.

## Requirements

- [Bun](https://bun.sh)
- Node ≥ 22.12

## Getting started

```sh
bun install
bun dev        # http://localhost:4321
bun run build  # static output to ./dist
bun preview    # serve the production build locally
```

## Structure

```text
src/
├── components/     Section components (Hero, Workshops, TeamMap, …) + Header/Footer
├── layouts/        Layout.astro — <head>, theme bootstrap, header/footer shell
├── pages/          Routes; each locale re-exports the shared <Home /> composition
├── i18n/ui.ts      All site copy, in all three languages
├── data/           Static data (Poland region geometry for the leader map)
├── styles/         global.css — design tokens, accent system, component classes
├── assets/         Optimised images (logo mark)
└── config.ts       Contact links + Web3Forms access key

public/og/          Social share cards, one per locale (generated, committed)
scripts/            generate-og.mjs — regenerates those cards
```

Page sections live in `src/components/Home.astro`, which is rendered by every locale's
`index.astro`. Changing the section order there changes it for all languages at once.

## Localisation

Astro's built-in i18n. Locales: `pl` (default, unprefixed), `en` (`/en`), `ua` (`/ua`, served
with `lang="uk"`).

All copy lives in a single typed dictionary at `src/i18n/ui.ts`. `pl` is the source of truth;
`en` and `ua` are typed against it, so a missing translation is a type error. **Every copy
change must land in all three languages** — Ukrainian is a first-class audience, not a
courtesy translation. Layouts must also survive English and Ukrainian text expansion.

Adding a page means adding it under `src/pages/`, `src/pages/en/`, and `src/pages/ua/`.

## Social share cards

`Layout.astro` emits canonical, hreflang, Open Graph and Twitter tags for every page, plus
`EducationalOrganization` JSON-LD. Those need absolute URLs, so `site` in `astro.config.mjs`
must stay pointed at the real domain — get it wrong and every unfurled link shows a broken
image.

The 1200×630 cards live in `public/og/` and are committed, not built. They are generated from
the site's own artwork (`logo-mark.webp` plus the wordmark paths lifted out of `Logo.astro`),
so the brand only has to be defined once:

```sh
bun run og
```

Re-run it after changing the logo or the taglines in `scripts/generate-og.mjs`. A share card
cannot follow the runtime accent picker, so it is frozen at the default green.

## Theming and the accent system

The site supports light/dark plus a runtime accent picker ("chameleon palette") with five
colours. Both are stored in `localStorage` and restored before first paint by an inline script
in `Layout.astro`.

Colour resolves through `--accent`, `--accent-strong`, `--accent-soft`, `--accent-glow`, and
`--accent-ink` in `src/styles/global.css`, exposed to Tailwind as `bg-accent`, `text-accent-ink`,
and friends. **Never hard-code a hue in new UI** — it will not follow the picker.

`--accent-ink` is the readable-on-any-surface variant; use it for text, not raw `--accent`.

The chameleon (`src/components/Chameleon.astro`) is the brand: its body fill resolves through
`--accent` so it recolours live with the picker. Keep that behaviour, not just the silhouette.

## Before going live

Two placeholders are still in `src/config.ts`:

- `WEB3FORMS_ACCESS_KEY` — currently `'YOUR_WEB3FORMS_ACCESS_KEY'`, so **no form submission
  reaches anyone**. Generate a free key for `liderzyjutra@gmail.com` at
  [web3forms.com](https://web3forms.com). Three forms depend on it: workshop booking, parent
  activation-code request, and general contact.
- `LINKS.lms` — `'#'` placeholder for the LMS platform URL.

## Content rules

The project is new and has no photos, statistics, testimonials, or cleared partner logos.
Do not invent any. Credibility comes from concrete real detail — the 40-minute workshop slot,
the named workshops, the named city leaders, the dated Bielsko-Biała agenda.

Accessibility: the audience includes minors from ~13. `prefers-reduced-motion` is respected and
focus outlines are visible — preserve both.
