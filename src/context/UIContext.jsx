import { createContext, useCallback, useContext, useRef, useState } from 'react'
const UIContext = createContext({ notify: () => {} })
export const useUI = () => useContext(UIContext)
export function UIProvider({ children }) {
  const [msg, setMsg] = useState('')
  const timer = useRef()
  const notify = useCallback((m) => { setMsg(m); clearTimeout(timer.current); timer.current = setTimeout(() => setMsg(''), 2600) }, [])
  return (
    <UIContext.Provider value={{ notify }}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {msg && <p className="rounded-full bg-plum px-5 py-3 text-sm font-bold text-cream shadow-lg">{msg}</p>}
      </div>
    </UIContext.Provider>
  )
}
