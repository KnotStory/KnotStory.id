import { createContext, useContext, useEffect, useState } from 'react'
import { getDB } from '../lib/db'
import { priceOf } from '../lib/studio'

const KEY = 'knotstory.cart.v1'
const CartContext = createContext(null)
export const useCart = () => useContext(CartContext)
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }

// Cart items: {key,type:'product',productId,name,qty} | {key,type:'custom',name,qty,design:{items}}.
// Prices are never stored: they are derived from the catalogue / studio price list on every read.
export function CartProvider({ children }) {
  const [raw, setRaw] = useState(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(raw)) } catch { /* ignore */ } }, [raw])
  const items = raw.map((c) => {
    if (c.type === 'custom') return { ...c, unitPrice: priceOf(c.design.items), stock: 99 }
    const p = getDB().products.find((x) => x.id === c.productId)
    return { ...c, name: p?.name ?? c.name, unitPrice: p?.price ?? 0, stock: p?.stock ?? 0, missing: !p, product: p }
  })
  const addProduct = (p, qty = 1) => {
    if (p.stock < 1) return false
    setRaw((cur) => {
      const f = cur.find((c) => c.productId === p.id)
      const q = Math.min((f?.qty || 0) + qty, p.stock)
      return f ? cur.map((c) => (c === f ? { ...c, qty: q } : c)) : [...cur, { key: 'p-' + p.id, type: 'product', productId: p.id, name: p.name, qty: q }]
    })
    return true
  }
  const addCustom = (design) => setRaw((cur) => [...cur, { key: 'c-' + crypto.randomUUID().slice(0, 8), type: 'custom', name: design.name || 'Custom keychain', qty: 1, design: { items: design.items } }])
  const setQty = (key, qty) => setRaw((cur) => cur.map((c) => {
    if (c.key !== key) return c
    const max = c.type === 'custom' ? 99 : (getDB().products.find((p) => p.id === c.productId)?.stock ?? 1)
    return { ...c, qty: Math.max(1, Math.min(qty, max, 99)) }
  }))
  const remove = (key) => setRaw((cur) => cur.filter((c) => c.key !== key))
  const subtotal = items.reduce((n, i) => n + i.qty * i.unitPrice, 0)
  return <CartContext.Provider value={{ items, addProduct, addCustom, setQty, remove, clear: () => setRaw([]), count: items.reduce((n, i) => n + i.qty, 0), subtotal, total: subtotal }}>{children}</CartContext.Provider>
}
