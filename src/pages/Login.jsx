import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthShell from '../components/AuthShell'
import { useAuth } from '../context/AuthContext'

const valid = (f) => (!/^\S+@\S+\.\S+$/.test(f.email) ? 'Enter a valid email address.' : f.password.length < 1 ? 'Enter your password.' : '')
export default function Login() {
  const { user, login } = useAuth(), nav = useNavigate(), loc = useLocation()
  const [f, setF] = useState({ email: '', password: '' }), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : loc.state?.from || '/account'} replace />
  const go = async (email, password) => {
    const v = valid({ email, password }); if (v) return setErr(v)
    setBusy(true); setErr('')
    const r = await login(email, password, 'customer')
    setBusy(false)
    r.error ? setErr(r.error) : nav(loc.state?.from || '/account', { replace: true })
  }
  return (
    <AuthShell title="Log in">
      <form onSubmit={(e) => { e.preventDefault(); go(f.email, f.password) }} className="space-y-4" noValidate>
        <div><label className="label" htmlFor="em">Email</label><input id="em" type="email" autoComplete="email" className="field" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
        <div><label className="label" htmlFor="pw">Password</label><input id="pw" type="password" autoComplete="current-password" className="field" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></div>
        {err && <p role="alert" className="rounded-xl bg-blush/60 p-3 text-sm">{err}</p>}
        <button className="btn btn-solid w-full" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
        <button type="button" className="btn btn-line w-full" disabled={busy} onClick={() => go('customer@knotstory.id', 'KnotStory123!')}>Login as Demo Customer</button>
        <p className="rounded-xl bg-butter/60 p-3 text-xs">Demo customer: <b>customer@knotstory.id</b> / <b>KnotStory123!</b>. Local demo only, not real accounts.</p>
        <p className="text-sm"><Link to="/register" className="underline">Create account</Link> · <Link to="/admin/login" className="underline">Admin login</Link></p>
      </form>
    </AuthShell>
  )
}
