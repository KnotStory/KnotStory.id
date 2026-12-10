import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AuthShell from '../components/AuthShell'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { user, register } = useAuth(), nav = useNavigate()
  const [f, setF] = useState({ name: '', email: '', password: '' }), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  if (user) return <Navigate to="/account" replace />
  const submit = async (e) => {
    e.preventDefault()
    if (!f.name.trim()) return setErr('Enter your name.')
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Enter a valid email address.')
    if (f.password.length < 8) return setErr('Password must be at least 8 characters.')
    setBusy(true); setErr('')
    const r = await register(f) // creates a CUSTOMER only; there is no way to choose a role
    setBusy(false)
    r.error ? setErr(r.error) : nav('/account', { replace: true })
  }
  return (
    <AuthShell title="Create an account">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div><label className="label" htmlFor="n">Full name</label><input id="n" autoComplete="name" className="field" value={f.name} onChange={set('name')} /></div>
        <div><label className="label" htmlFor="em">Email</label><input id="em" type="email" autoComplete="email" className="field" value={f.email} onChange={set('email')} /></div>
        <div><label className="label" htmlFor="pw">Password (8+ characters)</label><input id="pw" type="password" autoComplete="new-password" className="field" value={f.password} onChange={set('password')} /></div>
        {err && <p role="alert" className="rounded-xl bg-blush/60 p-3 text-sm">{err}</p>}
        <button className="btn btn-solid w-full" disabled={busy}>{busy ? 'Creating…' : 'Register'}</button>
        <p className="text-sm">Already registered? <Link to="/login" className="underline">Log in</Link></p>
      </form>
    </AuthShell>
  )
}
