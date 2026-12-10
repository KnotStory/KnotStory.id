import { Link } from 'react-router-dom'
export default function Logo({ light = false }) {
  return (
    <Link to="/" aria-label="KnotStory home" className="inline-flex items-center gap-2">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="14" fill="#B99AE8" />
        <circle cx="16" cy="16" r="8" fill="none" stroke={light ? '#FFF9F2' : '#594080'} strokeWidth="2.5" />
        <circle cx="16" cy="16" r="3" fill="#F5BBD2" />
      </svg>
      <span className={`font-display text-2xl font-bold ${light ? 'text-cream' : 'text-plum'}`}>KnotStory</span>
    </Link>
  )
}
