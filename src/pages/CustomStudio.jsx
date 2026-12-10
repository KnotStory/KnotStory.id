import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Redo2, Undo2, Trash2, Save, ShoppingBag, ArrowUpToLine } from 'lucide-react'
import Page from '../components/Page'
import { Art, StageItem, itemById, priceOf, studioCategories, studioItems } from '../lib/studio'
import { saveDesign } from '../lib/db'
import { idr } from '../lib/format'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useUI } from '../context/UIContext'

// Interactive editor built on SVG + Pointer Events (no extra dependency, works on mouse and touch).
// Konva.js was not used: it could not be installed/tested in the build environment. Same data model can move to Konva later.
const W = 300, H = 420, DRAFT = 'knotstory.studio.draft.v1', clamp = (v, a, b) => Math.max(a, Math.min(b, v))
// Drop drafts pieces whose component no longer exists (catalogue changed when real PNG assets were added).
const loadDraft = () => { try { return (JSON.parse(localStorage.getItem(DRAFT)) || []).filter((i) => itemById(i.itemId)) } catch { return [] } }

export default function CustomStudio() {
  const { user } = useAuth(), { addCustom } = useCart(), { notify } = useUI(), nav = useNavigate()
  const [h, setH] = useState(() => ({ past: [], items: loadDraft(), future: [] }))
  const [sel, setSel] = useState(null), [cat, setCat] = useState('base'), [name, setName] = useState('My keychain')
  const svg = useRef(null), drag = useRef(null), edit = useRef(null)
  const items = h.items, total = priceOf(items), selected = items.find((i) => i.uid === sel)

  useEffect(() => { try { localStorage.setItem(DRAFT, JSON.stringify(items)) } catch { /* ignore */ } }, [items])

  const push = (next) => setH((s) => ({ past: [...s.past.slice(-49), s.items], items: next, future: [] }))
  const undo = () => setH((s) => (s.past.length ? { past: s.past.slice(0, -1), items: s.past[s.past.length - 1], future: [s.items, ...s.future] } : s))
  const redo = () => setH((s) => (s.future.length ? { past: [...s.past, s.items], items: s.future[0], future: s.future.slice(1) } : s))
  const live = (uid, patch) => setH((s) => ({ ...s, items: s.items.map((i) => (i.uid === uid ? { ...i, ...patch } : i)) }))
  const point = (cx, cy) => { const r = svg.current.getBoundingClientRect(); return { x: clamp(((cx - r.left) / r.width) * W, 0, W), y: clamp(((cy - r.top) / r.height) * H, 0, H) } }

  const add = (itemId, pt) => {
    const d = itemById(itemId), n = items.length, uid = crypto.randomUUID().slice(0, 8)
    push([...items, { uid, itemId, x: pt?.x ?? W / 2 + (n % 5) * 10 - 20, y: pt?.y ?? H / 2 + (n % 5) * 10 - 20, scale: d.scale, rot: 0 }])
    setSel(uid)
  }
  const remove = (uid) => { push(items.filter((i) => i.uid !== uid)); setSel(null) }

  const down = (e, it) => {
    e.stopPropagation(); setSel(it.uid)
    const p = point(e.clientX, e.clientY)
    drag.current = { uid: it.uid, dx: p.x - it.x, dy: p.y - it.y, start: h.items, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e) => {
    const d = drag.current; if (!d) return
    const p = point(e.clientX, e.clientY); d.moved = true
    live(d.uid, { x: clamp(p.x - d.dx, 0, W), y: clamp(p.y - d.dy, 0, H) })
  }
  const up = () => { const d = drag.current; drag.current = null; if (d?.moved) setH((s) => ({ ...s, past: [...s.past.slice(-49), d.start], future: [] })) }
  const key = (e, it) => {
    const step = e.shiftKey ? 12 : 4, k = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key]
    if (k) { e.preventDefault(); push(items.map((i) => (i.uid === it.uid ? { ...i, x: clamp(i.x + k[0], 0, W), y: clamp(i.y + k[1], 0, H) } : i))) }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); remove(it.uid) }
  }
  // Slider edits update live; one history entry is committed when the gesture ends.
  const beginEdit = () => { if (!edit.current) edit.current = h.items }
  const endEdit = () => { const s0 = edit.current; edit.current = null; if (s0) setH((s) => (s.items === s0 ? s : { ...s, past: [...s.past.slice(-49), s0], future: [] })) }

  const save = () => {
    if (!items.length) return notify('Add some components first.')
    if (!user) { notify('Log in to save designs.'); return nav('/login', { state: { from: '/custom-studio' } }) }
    saveDesign(user.id, name.trim() || 'My keychain', items); notify('Design saved to your account.')
  }
  const toCart = () => { if (!items.length) return notify('Add some components first.'); addCustom({ name: name.trim() || 'Custom keychain', items }); notify('Custom keychain added to cart.') }

  const lines = Object.values(items.reduce((m, i) => { const d = itemById(i.itemId); (m[i.itemId] ||= { d, n: 0 }).n++; return m }, {}))
  const tool = 'btn btn-line !px-3 !py-2 disabled:opacity-40'
  return (
    <Page>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <p className="eyebrow mb-2">Custom Studio</p>
        <h1 className="text-4xl font-bold sm:text-5xl">Design your keychain</h1>
        <p className="mt-2 max-w-xl text-plum/75">Drag components onto the canvas (or tap to add), then drag to move. Select a piece to resize or rotate it.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)_300px]">
          <div className="order-2 lg:order-1">
            <div role="tablist" aria-label="Component categories" className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
              {studioCategories.map((c) => <button key={c.id} role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)} className={`shrink-0 rounded-full border-2 border-plum px-4 py-1.5 text-sm font-bold ${cat === c.id ? 'bg-plum text-cream' : ''}`}>{c.label}</button>)}
            </div>
            <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-2">
              {studioItems.filter((x) => x.cat === cat).map((x) => (
                <li key={x.id}>
                  <button draggable onDragStart={(e) => { e.dataTransfer.setData('text/plain', x.id); e.dataTransfer.effectAllowed = 'copy' }} onClick={() => add(x.id)}
                    aria-label={`Add ${x.name}, ${idr(x.price)}`} className="group w-full cursor-grab rounded-2xl bg-white p-2 text-center shadow-sm ring-1 ring-plum/10 transition hover:-translate-y-0.5 hover:ring-lavender">
                    <span className="mx-auto grid h-14 w-14 place-items-center"><Art item={x} size={56} /></span>{import.meta.env.DEV && x.flag && <span title={x.flag} className="block text-[10px] font-bold text-plum">⚠ asset</span>}
                    <span className="mt-1 block text-[11px] font-bold leading-tight">{x.name}</span><span className="block text-[11px] text-plum/60">{idr(x.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 lg:order-2">
            <div className="mb-3 flex flex-wrap items-center gap-2" role="toolbar" aria-label="Editor tools">
              <button className={tool} onClick={undo} disabled={!h.past.length}><Undo2 size={16} /> Undo</button>
              <button className={tool} onClick={redo} disabled={!h.future.length}><Redo2 size={16} /> Redo</button>
              <button className={tool} onClick={() => { push([]); setSel(null) }} disabled={!items.length}><Trash2 size={16} /> Clear</button>
            </div>
            <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData('text/plain'); if (itemById(id)) add(id, point(e.clientX, e.clientY)) }}
              className="mx-auto w-full max-w-md rounded-[2rem] bg-butter/50 p-3">
              <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="aspect-[300/420] w-full select-none rounded-[1.5rem] bg-cream" style={{ touchAction: 'none' }} onPointerDown={() => setSel(null)} role="group" aria-label="Keychain canvas">
                <path d={`M${W / 2} 0V${H}`} stroke="#B99AE8" strokeOpacity=".35" strokeDasharray="4 6" />
                {!items.length && <text x={W / 2} y={H / 2} textAnchor="middle" fontSize="13" fill="#594080" opacity=".5">Drop components here</text>}
                {items.map((it) => (
                  <g key={it.uid} transform={`translate(${it.x} ${it.y}) rotate(${it.rot}) scale(${it.scale})`} tabIndex={0} role="button" aria-label={`${itemById(it.itemId).name}. Arrow keys move, Delete removes.`}
                    style={{ cursor: 'grab', touchAction: 'none', outline: 'none' }} onFocus={() => setSel(it.uid)}
                    onPointerDown={(e) => down(e, it)} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={(e) => key(e, it)}>
                    <rect x="-50" y="-50" width="100" height="100" fill="transparent" />
                    <StageItem it={it} />
                    {sel === it.uid && <rect x="-52" y="-52" width="104" height="104" rx="8" fill="none" stroke="#594080" strokeWidth="1.5" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />}
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <aside className="order-3 space-y-5 rounded-3xl bg-white p-5 ring-1 ring-plum/10">
            <div><label className="label" htmlFor="dn">Design name</label><input id="dn" className="field" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} /></div>
            {selected ? (
              <div className="space-y-3 rounded-2xl bg-lavender/20 p-4">
                <p className="text-sm font-bold">{itemById(selected.itemId).name}</p>
                <label className="label" htmlFor="sc">Size</label>
                <input id="sc" type="range" min="0.3" max="3" step="0.05" value={selected.scale} className="w-full accent-plum" onPointerDown={beginEdit} onChange={(e) => { beginEdit(); live(selected.uid, { scale: Number(e.target.value) }) }} onPointerUp={endEdit} onKeyUp={endEdit} onBlur={endEdit} />
                <label className="label" htmlFor="ro">Rotation ({Math.round(selected.rot)}°)</label>
                <input id="ro" type="range" min="-180" max="180" step="1" value={selected.rot} className="w-full accent-plum" onPointerDown={beginEdit} onChange={(e) => { beginEdit(); live(selected.uid, { rot: Number(e.target.value) }) }} onPointerUp={endEdit} onKeyUp={endEdit} onBlur={endEdit} />
                <div className="flex gap-2">
                  <button className={tool} onClick={() => { const it = selected; push([...items.filter((i) => i.uid !== it.uid), it]) }}><ArrowUpToLine size={16} /> Front</button>
                  <button className={tool} onClick={() => remove(selected.uid)}><Trash2 size={16} /> Remove</button>
                </div>
              </div>
            ) : <p className="text-sm text-plum/60">Select a component on the canvas to resize, rotate or remove it.</p>}
            <div>
              <h2 className="text-lg font-bold">Summary</h2>
              {!lines.length ? <p className="mt-1 text-sm text-plum/60">No components yet.</p> : (
                <ul className="mt-2 space-y-1 text-sm">{lines.map(({ d, n }) => <li key={d.id} className="flex justify-between gap-2"><span>{n} × {d.name}</span><span>{idr(d.price * n)}</span></li>)}</ul>
              )}
              <p className="mt-3 flex justify-between border-t-2 border-plum pt-3 text-xl font-bold"><span>Total</span><span aria-live="polite">{idr(total)}</span></p>
            </div>
            <div className="grid gap-2">
              <button className="btn btn-solid" onClick={toCart} disabled={!items.length}><ShoppingBag size={16} /> Add to cart</button>
              <button className="btn btn-line" onClick={save} disabled={!items.length}><Save size={16} /> Save design</button>
              <Link to="/cart" className="text-center text-sm underline">View cart</Link>
            </div>
          </aside>
        </div>
      </section>
    </Page>
  )
}
