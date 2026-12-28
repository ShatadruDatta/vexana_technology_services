import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, m } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'

interface ToastProps { open: boolean; message: string; onClose: () => void; /** Milliseconds before it closes itself. */ duration?: number }

/**
 * Success popup at the bottom of the screen. Closes itself, but waits while hovered or focused.
 * Rendered into <body> so animated (transformed) parents cannot offset its fixed position.
 */
export default function Toast({ open, message, onClose, duration = 8000 }: ToastProps) {
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!open || paused) return
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [open, paused, duration, onClose])

  const close = () => { setPaused(false); onClose() }

  return createPortal(
    // The live region stays mounted so screen readers announce the message when it appears.
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-[calc(1.5rem+env(safe-area-inset-bottom))] z-[55] flex justify-center">
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.25 }}
            onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
            className="pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-xl border border-ink/10 bg-white p-4 text-ink shadow-2xl"
          >
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <p className="flex-1 text-sm font-medium leading-relaxed">{message}</p>
            <button type="button" onClick={close} aria-label="Close message" className="-m-2 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-dark transition-colors hover:bg-ink/5 hover:text-ink">
              <X className="size-4" aria-hidden="true" />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  )
}
