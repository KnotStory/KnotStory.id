// LOCAL DEMO DATABASE (localStorage). Not secure, not shared between browsers, for demonstration only.
// Anyone with browser dev tools can read or edit it. A real backend is required for production.
import { useSyncExternalStore } from 'react'
import { priceOf } from './studio'
import { heroPhotoFor } from '../data/heroSlides'

const KEY = 'knotstory.db.v1', SESSION = 'knotstory.session.v1'
const listeners = new Set()
let cache = null
const ls = {
  get: (k) => { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* private mode: memory only */ } },
  del: (k) => { try { localStorage.removeItem(k) } catch { /* ignore */ } },
}
const now = () => new Date().toISOString()
const photoDesc = (slug) => heroPhotoFor(slug).desc // product text describes what the photo actually shows
const prod = (n, slug, name, category, price, stock, shape, tone, featured, sold, description) =>
  ({ id: 'prod-' + n, slug, name, category, price, stock, shape, tone, featured, sold, description, createdAt: now() })

// The four products that replaced the old Rainbow Macramé / Alphabet Letter Charm / Heart Bead Strand / Moon & Star Charm entries.
// IDs, prices, stock and sold counts are preserved; only name, slug, description, category and placeholder styling change.
const CATALOG_UPDATE = [
  { id: 'prod-5', oldSlug: 'rainbow-macrame', oldName: 'Rainbow Macramé Keychain', slug: 'lavender-ribbon-tale', name: 'Lavender Ribbon Tale', category: 'macrame', tone: 'lavender', shape: 'cord',
    description: 'A delicate lavender cord keychain decorated with charming ribbons, pearl accents, and playful little charms.' },
  { id: 'prod-6', oldSlug: 'alphabet-letter-charm', oldName: 'Alphabet Letter Charm', slug: 'blueberry-star-trails', name: 'Blueberry Star Trails', category: 'macrame', tone: 'sky', shape: 'star',
    description: 'A playful blue-toned cord keychain featuring textured knots, tiny stars, and sweet decorative details.' },
  { id: 'prod-7', oldSlug: 'heart-bead-strand', oldName: 'Heart Bead Strand', slug: 'midnight-cherry-charm', name: 'Midnight Cherry Charm', category: 'macrame', tone: 'blush', shape: 'cherry',
    description: 'A bold combination of burgundy and black cords, finished with statement star, heart, and ribbon charms.' },
  { id: 'prod-8', oldSlug: 'moon-star-charm', oldName: 'Moon & Star Charm', slug: 'pinky-dream-parade', name: 'Pinky Dream Parade', category: 'macrame', tone: 'blush', shape: 'heart',
    description: 'A dreamy pink cord keychain decorated with adorable character charms, translucent bows, and sweet pastel details.' },
]
const U = Object.fromEntries(CATALOG_UPDATE.map((c) => [c.id, c]))
const upd = (id, price, stock, featured, sold) => { const c = U[id]; return prod(+id.slice(5), c.slug, c.name, c.category, price, stock, c.shape, c.tone, featured, sold, c.description) }
export const categories = [
  { id: 'macrame', name: 'Macramé' }, { id: 'beaded', name: 'Beaded' }, { id: 'alphabet', name: 'Alphabet' },
  { id: 'ribbon', name: 'Ribbon' }, { id: 'flower-heart', name: 'Flower & Heart' },
]
const seed = () => ({
  version: 1,
  seedFix: 2, // one-time data fixes already applied (see patchSeed)
  products: [
    prod(1, 'flower-garden', 'Flower Garden Keychain', 'flower-heart', 35000, 14, 'flower', 'blush', true, 21, photoDesc('flower-garden')),
    prod(2, 'pastel-ribbon', 'Pastel Ribbon Keychain', 'ribbon', 28000, 3, 'bow', 'sky', true, 17, photoDesc('pastel-ribbon')),
    prod(3, 'pearl-garden', 'Pearl Garden Keychain', 'beaded', 42000, 9, 'pearl', 'butter', true, 12, photoDesc('pearl-garden')),
    prod(4, 'cherry-blossom', 'Cherry Blossom Keychain', 'flower-heart', 38000, 6, 'cherry', 'lavender', true, 9, photoDesc('cherry-blossom')),
    upd('prod-5', 32000, 20, false, 15),
    upd('prod-6', 25000, 30, false, 25),
    upd('prod-7', 30000, 11, false, 6),
    upd('prod-8', 33000, 7, false, 4),
  ],
  users: [
    { id: 'u-customer', role: 'customer', email: 'customer@knotstory.id', name: 'Demo Customer', phone: '081234567890', salt: 'ks-demo-customer-salt', hash: '3700b9c5800d738208948d6dd90e2f9a5ff09117b9e95a5f4b9f63c7f23f9a68', createdAt: now() },
    { id: 'u-admin', role: 'admin', email: 'admin@knotstory.id', name: 'KnotStory Admin', phone: '', salt: 'ks-demo-admin-salt', hash: '02119e43cd0272d26af433bf7b8c56a482518684ac7db107ebcff89687d5adf6', createdAt: now() },
  ],
  orders: [], designs: [], wishlists: {},
})

const OLD_DESC = {
  'flower-garden': 'Tiny hand-knotted blooms in blush and cream on a soft cord.',
  'pastel-ribbon': 'Satin ribbon tied into a soft bow in baby blue and butter yellow.',
  'pearl-garden': 'Pearl and pastel beads threaded by hand.',
  'cherry-blossom': 'Delicate blossom charms in lavender and pink.',
}
// Runs ONCE per fix level for a stored database (guarded by seedFix), so later admin changes are never overwritten.
function patchSeed(db) {
  if (db.seedFix >= 2) return db
  let out = db
  if (!(db.seedFix >= 1)) { // fix 1: hero-photo descriptions and a purchasable Cherry Blossom
    out = { ...out, products: out.products.map((p) => {
      let q = p
      if (OLD_DESC[p.slug] && p.description === OLD_DESC[p.slug]) q = { ...q, description: photoDesc(p.slug) }
      if (p.slug === 'cherry-blossom' && p.stock === 0 && p.sold === 9) q = { ...q, stock: 6 }
      return q
    }) }
  }
  // fix 2: rename the four replaced products IN PLACE (same ids) and keep order history readable
  const products = out.products.map((p) => { const c = U[p.id]; return c && p.slug === c.oldSlug && p.name === c.oldName ? { ...p, slug: c.slug, name: c.name, description: c.description, category: c.category, tone: c.tone, shape: c.shape } : p })
  const orders = out.orders.map((o) => ({ ...o, items: o.items.map((i) => { const c = i.productId && U[i.productId]; return c && i.name === c.oldName ? { ...i, name: c.name } : i }) }))
  return { ...out, products, orders, seedFix: 2 }
}

export function initDB() {
  const saved = ls.get(KEY)
  cache = saved && saved.version === 1 ? patchSeed(saved) : seed()
  if (cache !== saved) ls.set(KEY, cache)
}
const commit = (next) => { cache = next; ls.set(KEY, next); listeners.forEach((f) => f()) }
export const getDB = () => cache
export const useDB = () => useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f) }, getDB)
export function resetDemo() { ls.del(KEY); ls.del(SESSION); ls.del('knotstory.cart.v1'); window.location.assign(import.meta.env.BASE_URL) }

// Auth (demo): PBKDF2 hashes via Web Crypto (needs https or localhost). No plaintext passwords are stored.
export async function hashPw(pw, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, k, 256)
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('')
}
export const session = { get: () => ls.get(SESSION)?.userId ?? null, set: (id) => ls.set(SESSION, { userId: id }), clear: () => ls.del(SESSION) }
export async function verifyLogin(email, password, role) {
  const u = cache.users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase())
  if (!u || (await hashPw(password, u.salt)) !== u.hash) return { error: 'Incorrect email or password.' }
  if (u.role !== role) return { error: role === 'admin' ? 'This account is not an administrator.' : 'Administrators must use the admin login.' }
  return { user: u }
}
// Role is ALWAYS 'customer' here; registration has no role input.
export async function registerCustomer({ name, email, password }) {
  if (cache.users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) return { error: 'That email is already registered.' }
  const salt = crypto.randomUUID()
  const user = { id: 'u-' + crypto.randomUUID().slice(0, 8), role: 'customer', email: email.trim(), name: name.trim(), phone: '', salt, hash: await hashPw(password, salt), createdAt: now() }
  commit({ ...cache, users: [...cache.users, user] })
  return { user }
}
export const updateProfile = (id, patch) => commit({ ...cache, users: cache.users.map((u) => (u.id === id ? { ...u, ...patch } : u)) })

export const saveProduct = (p) => {
  const exists = cache.products.some((x) => x.id === p.id)
  commit({ ...cache, products: exists ? cache.products.map((x) => (x.id === p.id ? p : x)) : [...cache.products, p] })
}
export const deleteProduct = (id) => commit({ ...cache, products: cache.products.filter((p) => p.id !== id) })

export const wishKey = (uid) => uid || 'guest'
export const toggleWish = (uid, pid) => {
  const k = wishKey(uid), cur = cache.wishlists[k] || []
  commit({ ...cache, wishlists: { ...cache.wishlists, [k]: cur.includes(pid) ? cur.filter((x) => x !== pid) : [...cur, pid] } })
}

export const saveDesign = (userId, name, items) => {
  const d = { id: 'd-' + crypto.randomUUID().slice(0, 8), userId, name, items, total: priceOf(items), createdAt: now() }
  commit({ ...cache, designs: [...cache.designs, d] })
  return d
}

// Orders. Prices are re-read from the catalogue here (never trusted from the cart). Payment is SIMULATED.
export function placeOrder(userId, cartItems, recipient) {
  const products = cache.products.map((p) => ({ ...p })), lines = []
  for (const c of cartItems) {
    if (c.type === 'custom') { lines.push({ type: 'custom', name: c.name, qty: c.qty, unitPrice: priceOf(c.design.items), design: c.design }); continue }
    const p = products.find((x) => x.id === c.productId)
    if (!p) return { error: c.name + ' is no longer available.' }
    if (p.stock < c.qty) return { error: p.stock ? 'Only ' + p.stock + ' of ' + p.name + ' left.' : p.name + ' is sold out.' }
    p.stock -= c.qty; p.sold += c.qty
    lines.push({ type: 'product', productId: p.id, name: p.name, qty: c.qty, unitPrice: p.price })
  }
  if (!lines.length) return { error: 'Your cart is empty.' }
  const d = new Date(), seq = String(cache.orders.length + 1).padStart(4, '0')
  const order = {
    id: 'KS-' + d.toISOString().slice(0, 10).replace(/-/g, '') + '-' + seq, userId, date: d.toISOString(), status: 'Pending', items: lines,
    recipient, total: lines.reduce((n, l) => n + l.qty * l.unitPrice, 0), payment: 'Simulated (demo, no real payment)',
  }
  commit({ ...cache, products, orders: [order, ...cache.orders] })
  return { order }
}
// Status changes keep inventory consistent: cancelling restocks, un-cancelling re-deducts.
export function setOrderStatus(id, status) {
  const o = cache.orders.find((x) => x.id === id)
  if (!o || o.status === status) return
  const adjust = (sign) => cache.products.map((p) => { const l = o.items.find((i) => i.productId === p.id); return l ? { ...p, stock: Math.max(0, p.stock + sign * l.qty), sold: Math.max(0, p.sold - sign * l.qty) } : p })
  let products = cache.products
  if (status === 'Cancelled') products = adjust(+1)
  else if (o.status === 'Cancelled') products = adjust(-1)
  commit({ ...cache, products, orders: cache.orders.map((x) => (x.id === id ? { ...x, status } : x)) })
}
