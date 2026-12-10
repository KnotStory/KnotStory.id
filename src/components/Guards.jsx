import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// UI-level route protection by role. Demo only: a determined user can bypass client-side checks (see README).
export function RequireRole({ role, children }) {
  const { user } = useAuth()
  const loc = useLocation()
  if (!user) return <Navigate to={role === 'admin' ? '/admin/login' : '/login'} state={{ from: loc.pathname }} replace />
  if (user.role !== role) return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-3xl font-bold">{role === 'admin' ? 'Admins only' : 'Customer area'}</h1>
      <p className="mt-3 text-plum/70">{role === 'admin' ? 'Your account does not have access to the admin dashboard.' : 'Please use a customer account for this page.'}</p>
      <Link to="/" className="btn btn-line mt-6">Back home</Link>
    </div>
  )
  return children
}
