import { studioAssets } from '../data/studioAssets'
// Custom Studio component catalogue + one SVG illustration per component (temporary art, see ASSETS.md).
// Prices come ONLY from this catalogue. To use real PNGs later, set `img` on an item (rendered instead of the art).
const S = { stroke: '#594080', strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' }
export const art = {
  cord: (c) => <path d="M0-50C14-32-14-16 0 0S14 32 0 50" fill="none" stroke={c} strokeWidth="10" strokeLinecap="round" />,
  rope: (c) => <g {...S} fill="none"><path d="M0-50V50" stroke={c} strokeWidth="12" /><path d="M-6-44l12 8m-12 8l12 8m-12 8l12 8m-12 8l12 8m-12 8l12 8m-12 8l12 8" strokeWidth="1.5" /></g>,
  acrylic: (c) => <g {...S}><rect x="-28" y="-36" width="56" height="72" rx="16" fill={c} fillOpacity=".55" /><circle cy="-24" r="5" fill="#FFF9F2" /></g>,
  chain: (c) => <g {...S} fill={c}>{[-40, -24, -8, 8, 24, 40].map((y) => <circle key={y} cy={y} r="7" />)}</g>,
  letter: (c) => <g {...S}><rect x="-20" y="-20" width="40" height="40" rx="9" fill={c} /><text y="9" textAnchor="middle" fontSize="26" fontWeight="700" fill="#594080" stroke="none">A</text></g>,
  pearl: (c) => <g {...S}><circle r="20" fill={c} /><circle cx="-7" cy="-8" r="5" fill="#fff" stroke="none" opacity=".85" /></g>,
  bead: (c) => <circle r="18" fill={c} {...S} />,
  glass: (c) => <circle r="18" fill={c} fillOpacity=".35" {...S} />,
  heart: (c) => <path d="M0 30C-40 4-30-26 0-10 30-26 40 4 0 30z" fill={c} {...S} />,
  star: (c) => <path d="M0-30l9 20 22 3-16 15 4 22-19-11-19 11 4-22-16-15 22-3z" fill={c} {...S} />,
  flower: (c) => <g {...S}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy="-16" rx="11" ry="15" fill={c} transform={`rotate(${a})`} />)}<circle r="8" fill="#F8E6A5" /></g>,
  butterfly: (c) => <g {...S} fill={c}><ellipse cx="-17" cy="-9" rx="17" ry="20" /><ellipse cx="17" cy="-9" rx="17" ry="20" /><ellipse cx="-12" cy="17" rx="11" ry="13" /><ellipse cx="12" cy="17" rx="11" ry="13" /><path d="M0-22V28" fill="none" /></g>,
  bunny: (c) => <g {...S} fill={c}><ellipse cx="-11" cy="-30" rx="7" ry="18" /><ellipse cx="11" cy="-30" rx="7" ry="18" /><circle cy="4" r="24" /><circle cx="-8" cy="0" r="2.5" fill="#594080" /><circle cx="8" cy="0" r="2.5" fill="#594080" /></g>,
  bear: (c) => <g {...S} fill={c}><circle cx="-20" cy="-22" r="10" /><circle cx="20" cy="-22" r="10" /><circle cy="2" r="28" /><circle cx="-9" cy="-3" r="2.5" fill="#594080" /><circle cx="9" cy="-3" r="2.5" fill="#594080" /><ellipse cy="9" rx="6" ry="4" fill="#FFF9F2" /></g>,
  cherry: (c) => <g {...S}><path d="M-14 10C-10-20 0-30 8-34M16 14C16-14 12-26 8-34" fill="none" /><circle cx="-14" cy="18" r="13" fill={c} /><circle cx="16" cy="22" r="13" fill={c} /></g>,
  bow: (c) => <g {...S} fill={c}><path d="M0 0C-14-24-40-18-34 2S-14 16 0 0zM0 0C14-24 40-18 34 2S14 16 0 0z" /><circle r="6" /><path d="M-4 6l-10 26M4 6l10 26" fill="none" /></g>,
  cloud: (c) => <path d="M-30 14a14 14 0 0 1 4-27 20 20 0 0 1 38-6 16 16 0 0 1 14 33z" fill={c} {...S} />,
  moon: (c) => <path d="M14-32A32 32 0 1 0 30 18 26 26 0 0 1 14-32z" fill={c} {...S} />,
  satin: (c) => <path d="M-8-50H8L14 50H-14z" fill={c} {...S} />,
  tassel: (c) => <g {...S}><rect x="-8" y="-40" width="16" height="12" rx="3" fill="#F8E6A5" /><path d="M-12-28h24l6 66h-36z" fill={c} /></g>,
  crystal: (c) => <path d="M-18-12L0-30 18-12 0 30z" fill={c} fillOpacity=".7" {...S} />,
  clasp: (c) => <g {...S}><circle cy="-14" r="13" fill="none" stroke={c} strokeWidth="5" /><rect x="-9" y="2" width="18" height="30" rx="6" fill={c} /></g>,
  ring: (c) => <circle r="26" fill="none" stroke={c} strokeWidth="6" />,
  lobster: (c) => <g {...S}><path d="M0-34C20-34 22-6 8 8L0 34" fill="none" stroke={c} strokeWidth="6" /></g>,
}

export const studioCategories = [
  { id: 'base', label: 'Base' }, { id: 'alphabet', label: 'Alphabet' }, { id: 'beads', label: 'Beads & Gems' },
  { id: 'flowers', label: 'Flowers' }, { id: 'shapes', label: 'Hearts & Stars' }, { id: 'charms', label: 'Charms' },
  { id: 'bows', label: 'Bows & Ribbons' }, { id: 'tassels', label: 'Tassels & Chains' }, { id: 'hardware', label: 'Clasps & Rings' },
]
const P = '#F5BBD2', L = '#B99AE8', B = '#B9DDF5', Y = '#F8E6A5'
// "Base" has no photo assets yet (no macramé/rope/acrylic PNGs were provided): these four stay as SVG placeholders.
const base = (id, name, price, shape, color) => ({ id, cat: 'base', name, price, shape, color, scale: 1.6 })
const baseItems = [base('macrame-cord', 'Macramé cord', 10000, 'cord', P), base('rope', 'Rope', 8000, 'rope', L), base('acrylic-base', 'Acrylic base', 12000, 'acrylic', B), base('beaded-chain', 'Beaded chain', 9000, 'chain', Y)]
const IMG = import.meta.env.BASE_URL + 'images/custom-studio/'
// Photo components. Each PNG is drawn inside a 100×100 box with its own aspect ratio preserved; default scale = size / 100.
const pngItems = studioAssets.map((a) => ({ ...a, img: IMG + a.file, scale: a.size / 100 }))
export const studioItems = [...baseItems, ...pngItems]
export const itemById = (id) => studioItems.find((x) => x.id === id)
export const priceOf = (items) => items.reduce((n, it) => n + (itemById(it.itemId)?.price || 0), 0)

// Palette thumbnail: object-contain keeps the aspect ratio and centers the object; transparency is preserved.
export function Art({ item, size = 100 }) {
  if (item.img) return <img src={item.img} alt="" width={item.w} height={item.h} loading="lazy" decoding="async" draggable={false} style={{ maxWidth: size, maxHeight: size }} className="object-contain" />
  return <svg viewBox="-60 -60 120 120" width={size} height={size} aria-hidden="true">{art[item.shape](item.color)}</svg>
}
export const StageItem = ({ it }) => { // one placed component
  const d = itemById(it.itemId)
  if (!d) return null
  if (!d.img) return art[d.shape](d.color)
  const k = 100 / Math.max(d.w, d.h), w = d.w * k, h = d.h * k
  return (
    <>
      {d.clipTop && <clipPath id="ks-clip-top"><rect x="-50" y={-50 + 100 * d.clipTop} width="100" height="100" /></clipPath>}
      <image href={d.img} x={-w / 2} y={-h / 2} width={w} height={h} preserveAspectRatio="xMidYMid meet" clipPath={d.clipTop ? 'url(#ks-clip-top)' : undefined} />
    </>
  )
}
// Read-only render of a saved design (cart, orders, admin).
export function DesignPreview({ items, className = 'h-24 w-20' }) {
  return (
    <svg viewBox="0 0 300 420" className={`${className} rounded-xl bg-cream`} role="img" aria-label="Custom keychain design preview">
      {items.map((it) => <g key={it.uid} transform={`translate(${it.x} ${it.y}) rotate(${it.rot}) scale(${it.scale})`}><StageItem it={it} /></g>)}
    </svg>
  )
}
