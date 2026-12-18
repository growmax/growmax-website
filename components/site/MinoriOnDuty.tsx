import { Play } from 'lucide-react'

// One animated performance shared by the seasonal homepage and the art previews.
// Only a still loads until the seasonal player opts into motion.
export function MinoriOnDuty({ animate = false }: { animate?: boolean }) {
  return (
    <a
      className="minori-crossing"
      href="/minori-ai#film"
      aria-label="Watch Minori check a quote in 12 seconds"
    >
      <span className="minori-steps" data-animate={animate} aria-hidden="true" />
      <span className="hint">
        <Play /> Watch Minori · 12s
      </span>
    </a>
  )
}
