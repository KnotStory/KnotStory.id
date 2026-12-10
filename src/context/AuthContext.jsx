import { createContext, useContext, useState } from 'react'
import { useDB, session, verifyLogin, registerCustomer } from '../lib/db'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

// Session = a userId in localStorage (persists across refresh). Demo only: see README limitations.
export function AuthProvider({ children }) {
  const db = useDB()
  const [uid, setUid] = useState(() => session.get())
  const user = db.users.find((u) => u.id === uid) || null
  const finish = (r) => { if (r.user) { session.set(r.user.id); setUid(r.user.id) } return r }
  const value = {
    user, role: user?.role ?? null, isAdmin: user?.role === 'admin',
    login: async (email, pw, role = 'customer') => finish(await verifyLogin(email, pw, role)),
    register: async (f) => finish(await registerCustomer(f)),
    logout: () => { session.clear(); setUid(null) },
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
