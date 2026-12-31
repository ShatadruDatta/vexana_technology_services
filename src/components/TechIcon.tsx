import { techLogos } from '@/data/techLogos'
import type { Technology } from '@/data/technologies'

/** Decorative: the technology name is always shown as text beside it. */
export default function TechIcon({ icon }: { icon: Technology['icon'] }) {
  if (typeof icon !== 'string') {
    const Icon = icon
    return <Icon className="size-6 shrink-0 text-brand" aria-hidden="true" />
  }
  const { color, path } = techLogos[icon]
  return <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill={color} aria-hidden="true"><path d={path} /></svg>
}
