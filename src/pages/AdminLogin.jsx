import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import AuthShell from '../components/AuthShell'
import { useAuth } from '../context/AuthContext'

export default function AdminLogin() {
  const { user, login, logout } = useAuth(), nav = useNavigate()
  const [f, setF] = useState({ email: '', password: '' }), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  if (user?.role === 'admin') return <Navigate to="/admin" replace />
  const submit = async (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(f.email) || !f.password) return setErr('Enter your admin email and password.')
    setBusy(true); setErr('')
    if (user) logout()
    const r = await login(f.email, f.password, 'admin')
    setBusy(false)
    r.error ? setErr(r.error) : nav('/admin', { replace: true })
  }
  return (
    <AuthShell eyebrow="Staff" title="Admin login">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div><label className="label" htmlFor="ae">Admin email</label><input id="ae" type="email" autoComplete="username" className="field" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
        <div><label className="label" htmlFor="ap">Password</label><input id="ap" type="password" autoComplete="current-password" className="field" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></div>
        {err && <p role="alert" className="rounded-xl bg-blush/60 p-3 text-sm">{err}</p>}
        <button className="btn btn-solid w-full" disabled={busy}>{busy ? 'Checking…' : 'Log in as admin'}</button>
        <p className="text-xs text-plum/60">Local demo login. Credentials are in the README, not on this page.</p>
      </form>
    </AuthShell>
  )
}
