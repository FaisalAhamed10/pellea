# Pellea

Concept storefront for a dermatologist-led skincare brand. Six products, with the strength of every active printed on the front of the pack.

The brand, team, reviews and formulas are fictional. No orders or payments are processed.

## Run it

```
npm install
npm run dev       # http://localhost:5340
npm run build     # type-check and production build into dist/
npm run preview   # serve the build on http://localhost:5341
```

Live demo: https://faisalahamed10.github.io/pellea/ (built with `npm run build:pages`, served from the `gh-pages` branch).

Discount code for the demo: `PELLEA10` (10% off).

## Structure

```
src/
  data/        products, concerns, ingredients, collections, reviews, articles
  store/       cart state, discount codes, localStorage persistence, demo orders
  lib/         GSAP + Lenis setup, dialog focus handling, formatting
  components/  header, footer, drawer, search, product card, formula bar, form parts
  sections/    homepage sections
  pages/       one file per route
public/images/ responsive WebP, named <image>-<width>.webp
tools/         scripts that produce the images
```

Motion is declarative. Add `data-lines`, `data-rise`, `data-unveil` or `data-drift` to an element inside `<Page>` and `lib/motion.ts` wires it up. All of it is skipped when the visitor prefers reduced motion.

## Images

Product photography was modelled and rendered for this project in Blender (`tools/make_labels.py`, `tools/blender_scene.py`), so there are no third-party rights in it. To change a price or text on the site, edit `src/data`. To change a pack, edit the label script and render again.

Photographs of people are CC0, found through Openverse:

| File | Photographer | Source |
| --- | --- | --- |
| photo-hand | Authentic Stock | https://stocksnap.io/photo/beauty-woman-6N8ZMJNQU6 |
| photo-dropper | Authentic Stock | https://stocksnap.io/photo/beauty-skincare-LRSAT4NCLS |
| photo-towel | Authentic Stock | https://stocksnap.io/photo/woman-skin-3AECYIAEDE |
| photo-jar | Authentic Stock | https://stocksnap.io/photo/woman-skin-VEP8AYJMNI |
| photo-beach | Studio 7042 | https://stocksnap.io/photo/free-woman-XYYBL0BLKK |

They are 960px wide, so keep them to half-width layouts, or replace them with the full-size originals from the links above.

## Before using this for a real brand

- Run a trademark check on the name.
- Replace the formulas, claims, reviews and prices with approved ones. Sunscreen and cosmetic claims are regulated in most markets.
- Connect a real commerce backend. The checkout is a front-end simulation and has no card form.
- Host with a single-page-app fallback, so `/shop/...` links load `index.html`.
