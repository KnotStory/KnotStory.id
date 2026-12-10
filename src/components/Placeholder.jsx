import { art } from '../lib/studio'
const tones = { lavender: 'bg-lavender', blush: 'bg-blush', sky: 'bg-sky', butter: 'bg-butter' }
const fills = { lavender: '#FFF9F2', blush: '#FFF9F2', sky: '#FFF9F2', butter: '#F5BBD2' }
// Temporary product art: one simple illustration per product on a soft studio backdrop. Replace with photos later (ASSETS.md).
export default function Placeholder({ tone = 'lavender', shape = 'flower', label = 'Product', className = '' }) {
  return (
    <div role="img" aria-label={`${label} (placeholder image)`} className={`grid place-items-center ${tones[tone] || tones.lavender} ${className}`}
      style={{ backgroundImage: 'radial-gradient(120% 90% at 30% 10%, rgba(255,249,242,.7), transparent 60%)' }}>
      <svg viewBox="-60 -60 120 120" className="h-3/5 w-3/5" aria-hidden="true">{(art[shape] || art.flower)(fills[tone] || '#FFF9F2')}</svg>
    </div>
  )
}
