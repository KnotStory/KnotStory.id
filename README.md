# KnotStory.id: Phase 3 (local demo store + interactive Custom Studio)

React 18 · Vite 5 · Tailwind 3 · React Router 6 · GSAP. **No backend, no API keys, no Supabase.** All data lives in the browser (localStorage).

## Install and run (Windows)
1. Install Node.js LTS (18 or newer) from nodejs.org.
2. Unzip the project, open the folder, type `cmd` in the address bar and press Enter (or open PowerShell there).
3. Run:
```
npm install
npm run dev
```
4. Open **http://localhost:5173/knotstory/** (the `/knotstory/` part is required). Use `localhost`: password hashing needs a secure context (localhost or https), so a LAN IP address will not work for login.

Other commands: `npm run build` (production build + `dist/404.html`), `npm run preview`.

## Demo accounts
| Role | How to sign in |
|---|---|
| Customer | **/login** → button "Login as Demo Customer" (or `customer@knotstory.id` / `KnotStory123!`) |
| Admin | **/admin/login** → `admin@knotstory.id` / `KnotStoryAdmin2026!` (shown only here, never on public pages) |

Registration only ever creates **customers**; there is no role field. Customers cannot open `/admin`; admins cannot use the customer login form.
"Reset demo data" is in the footer and in the admin dashboard.

## What works
- Catalogue: list, detail, search, category filter, sorting (incl. best sellers), stock display, related products, featured/best sellers on the homepage.
- Cart (guest or logged in, persists on refresh, quantity limited by stock), wishlist (persists; separate per customer, guests share a "guest" list), checkout (recipient, address, notes, summary), confirmation page, order history with statuses Pending / Processing / Shipped / Completed / Cancelled.
- **Payment is simulated.** No money is processed and the site says so on checkout and on the order page.
- Custom Studio: 29 components in 5 categories, each its own piece of art; drag from the palette onto the canvas (mouse), tap to add (touch/keyboard), drag to move, resize and rotate sliders, bring to front, remove, arrow-key nudging, undo/redo, clear, live summary and price from the catalogue (`src/lib/studio.jsx`), save design (customer), add to cart; the cart, orders and admin show a preview of the saved design. A draft survives refresh.
- Admin dashboard: overview (revenue, orders, pending, customers, products, 7-day sales chart, best sellers, status counts, recent orders), products (add/edit/delete, image upload under 300 KB, price, stock, category, description, featured, inline stock edit with low/out-of-stock badges), orders (details, customer info, design previews, status updates; cancelling restocks), customers (details and order history).
- Data persists after refresh. Orders placed by customers appear in the admin dashboard, and product changes appear in the shop. Stock is re-checked and prices recomputed from the catalogue when an order is placed.

## Demo security limits (read this)
This is **not production security**. Everything runs in the browser: anyone with dev tools can read or edit localStorage, including users, orders and roles, and route protection can be bypassed. Passwords are stored only as salted PBKDF2 hashes (no plaintext in code or storage), but the demo accounts' passwords are public in this README. Real accounts, payments and admin access need a server (the earlier Supabase schema with row-level security is kept in `docs/future-supabase/` for that later step).

## Images
See **ASSETS.md** (where each image is used, problems found) and `docs/studio-asset-map.md` (all Custom Studio components). Catalog product photos were not found in the project and are still placeholders; add them as `src/assets/products/<slug>.jpg`.

## Structure
`src/components` · `pages` (incl. `Admin.jsx`, `CustomStudio.jsx`) · `context` (Auth, Cart, UI) · `lib` (`db.js` local database, `studio.jsx` component catalogue and art) · `data` (homepage hero showcase) · `hooks` · `assets` · `styles`.

## Deployment to GitHub Pages (repository `knotstory`)

### How the base path works
`vite.config.js` sets Vite's `base`. React Router reads it through `import.meta.env.BASE_URL`.

| Situation | Build command | Resulting base |
|---|---|---|
| Project site `https://<user>.github.io/knotstory/` (default) | `npm run build` | `/knotstory/` |
| Repo has another name | `VITE_BASE_PATH=/other-name/ npm run build` | `/other-name/` |
| Custom domain `knotstory.id` | `VITE_BASE_PATH=/ npm run build` | `/` |

`npm run build` also copies `dist/index.html` to `dist/404.html`. GitHub Pages has no SPA fallback, so a refresh on
`/knotstory/shop` would otherwise 404. Note: Pages still answers such deep links with HTTP status 404 (the app loads, but
search engines may treat those URLs as errors). Moving to a static-prerendered or hash-routed setup is a later decision.

### Option A — GitHub Actions (recommended; workflow included)
1. Push this project to a GitHub repo named `knotstory` on branch `main`.
2. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Push to `main` (or run the workflow manually). `.github/workflows/deploy.yml` builds and publishes `dist/`.
   The base path is derived from the repo name automatically (`/knotstory/`).
4. The site appears at `https://<user>.github.io/knotstory/`.

### Option B — manual / `gh-pages` branch
Run `npm run build`, then publish the contents of `dist/` to a branch you set as the Pages source.

### Custom domain `knotstory.id`
1. **Add the domain in GitHub first**: Settings → Pages → Custom domain → `knotstory.id` → Save
   (GitHub also recommends verifying the domain to prevent takeovers).
2. **Build with root base path.** With Actions: create a repository *variable* `VITE_BASE_PATH` = `/`
   (Settings → Secrets and variables → Actions → Variables). Locally: `VITE_BASE_PATH=/ npm run build`.
   Skipping this is the most common mistake: with the custom domain the site lives at `/`, so a `/knotstory/` base
   produces a blank page with 404'd assets.
3. **DNS at your registrar** (propagation can take up to 24 h):
   - Apex `knotstory.id`: `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
     (optional `AAAA`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`).
   - `www`: `CNAME` → `<your-github-username>.github.io` (user/org name only, **no repo name**).
   - Do not use wildcard DNS records.
4. After DNS resolves, tick **Enforce HTTPS** in Settings → Pages.
5. `CNAME` file: not needed when deploying with the included GitHub Actions workflow (GitHub ignores it).
   If you instead publish from a branch (Option B), put a file `public/CNAME` containing exactly `knotstory.id`
   so it is included in `dist/` and the domain is not reset on each publish.

Check current values against GitHub's docs: "Managing a custom domain for your GitHub Pages site".

## Manual test checklist
- [ ] `npm install` and `npm run build` succeed; `npm run preview` works under `/knotstory/`
- [ ] Customer: demo login, wishlist, add to cart, checkout, order appears in Account, `/admin` is refused
- [ ] Admin: login at `/admin/login`, order from the customer is visible, change its status, edit stock, add/delete a product and see it in the shop
- [ ] Studio: drag from palette, move, resize, rotate, undo/redo, clear, price updates, add to cart, preview shows in cart; test on a phone-width window with tap and touch drag
- [ ] Refresh keeps cart, wishlist, session, orders; "Reset demo data" restores the seed
- [ ] 360 / 768 / 1280 px layouts, keyboard navigation, reduced motion
