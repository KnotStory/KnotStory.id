import { useRef } from 'react'
import { useGsap, pageMotion } from '../hooks/useGsap'
export default function Page({ children }) {
  const ref = useRef(null)
  useGsap(ref, () => pageMotion(ref.current))
  return <div ref={ref}>{children}</div>
}
