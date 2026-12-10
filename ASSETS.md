# Image assets

## Where everything is
| Folder | Contents | Used in |
|---|---|---|
| `public/images/hero/` | flower-garden, pastel-ribbon, pearl-garden, cherry-blossom (.webp, 720 px + 1278 px) | Homepage hero slideshow (4 slides) and the Pastel Pop section |
| `public/images/campaign/` | pastel-bunny-still-life (.webp) | Homepage campaign section. **The photo is text-free**; all copy is HTML |
| `public/images/packaging/` | gift-flatlay (.webp) | Packaging section |
| `public/images/behind-the-scenes/` | charm-making-studio (.webp) | Behind-the-scenes section |
| `public/images/custom-studio/alphabet/` | alphabet_A–Z.png (original files, unchanged) | Custom Studio, "Alphabet" |
| `public/images/custom-studio/components/` | component_01–85.png (original files, unchanged) | Custom Studio (84 used) |
| `public/images/collection/`, `lifestyle/` | empty (README only) | reserved |
| `source-assets/original-zip/` | the untouched original ZIP contents | not deployed |

Photos were converted PNG → WebP (quality 88, ~2.2 MB → ~170 KB each) with smaller variants for mobile; originals are kept in `source-assets/`.
The zip's misspelled folders were renamed: `behaind the scene` → `behind-the-scenes`, `campaing` → `campaign`, `packagin` → `packaging`.

## Shop product photos (all 8 products now have photos)
| Product | Slug | Photo | Location |
|---|---|---|---|
| Flower Garden Keychain | flower-garden | same file as hero slide 1 | `public/images/hero/flower-garden.webp` |
| Pastel Ribbon Keychain | pastel-ribbon | hero slide 2 | `public/images/hero/pastel-ribbon.webp` |
| Pearl Garden Keychain | pearl-garden | hero slide 3 | `public/images/hero/pearl-garden.webp` |
| Cherry Blossom Keychain | cherry-blossom | hero slide 4 | `public/images/hero/cherry-blossom.webp` |
| Lavender Ribbon Tale | lavender-ribbon-tale | provided product photo (unmodified) | `src/assets/products/lavender-ribbon-tale.jpg` |
| Blueberry Star Trails | blueberry-star-trails | provided product photo (unmodified) | `src/assets/products/blueberry-star-trails.jpg` |
| Midnight Cherry Charm | midnight-cherry-charm | provided product photo (unmodified) | `src/assets/products/midnight-cherry-charm.jpg` |
| Pinky Dream Parade | pinky-dream-parade | provided product photo (unmodified) | `src/assets/products/pinky-dream-parade.jpg` |

Lookup (`src/components/ProductImage.jsx`, by slug): admin-uploaded image, then `src/assets/products/<slug>.jpg`, then the hero photo with the same slug, then a placeholder illustration.
The four newest products replaced the old Rainbow Macramé / Alphabet Letter Charm / Heart Bead Strand / Moon & Star Charm entries **in place** (ids `prod-5`..`prod-8`, prices, stock and sales counts preserved; orders and wishlists keep working). Old URLs such as `/shop/rainbow-macrame` no longer exist.
Prices, stock and categories are demo values in `src/lib/db.js` (editable in Admin). The four new products are filed under the "Macramé" category (cord keychains). The photos are 540-736 px wide, so they will look soft on very large or high-density screens.

## Catalog product photos (NOT FOUND)
The project contained **no image files** besides the new ones, so the six existing catalog photos could not be located and nothing was replaced or invented.
Shop cards still show temporary illustrations. To add the real photos, put them in `src/assets/products/<slug>.jpg` (slugs are in `src/lib/db.js`, e.g. `flower-garden`, `pastel-ribbon`) and they are picked up automatically; the hero/campaign photos are deliberately not used on catalog cards.

## Problem assets (not silently changed; originals untouched)
1. **component_01.png** is a collage of 25 letter beads (A–Y), not a single component. Excluded from the Studio.
2. **Alphabet PNGs (all 26) are only 44×44 px** and look soft when enlarged. They appear cut from a sheet: J–Z contain a sliver of the bead above (hidden at runtime with a non-destructive clip), and the beads are slightly cropped at the sides.
3. **alphabet_X, Y, Z are visibly cropped** (the Z letter is cut off). Included, but flagged with "⚠ asset" in dev mode. Please re-export them.
4. Several pearls/hearts (e.g. 02–15, 82–85) are small (60–116 px) with soft feathered edges; fine at default size, soft when scaled up.
5. component_18, 29, 48, 63, 64 each contain 2–3 objects in one PNG (kept as "pair/trio" items).
6. **No base assets** (macramé cord, rope, acrylic base) were provided, so the four "Base" items remain SVG placeholders.
7. Hero/packaging/behind-the-scenes photos contain "KnotStory" printed on props (box, card, bag). That is part of the original photographs.

Full component naming and prices: `docs/studio-asset-map.md`.
