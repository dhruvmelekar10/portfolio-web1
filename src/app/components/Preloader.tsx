import { AnimatePresence, animate, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { site } from '../../data/site'

// A short counted reveal on first visit per tab. Everything is skipped when
// the user prefers reduced motion.
export function Preloader() {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !sessionStorage.getItem('preloaded')
  })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!show) return
    document.body.style.overflow = 'hidden'
    const controls = animate(0, 100, {
      duration: 1.1,
      ease: [0.4, 0, 0.2, 1],
      onUpdate: (value) => setCount(Math.round(value)),
    })
    const timer = window.setTimeout(() => {
      setShow(false)
      sessionStorage.setItem('preloaded', '1')
    }, 1500)
    return () => {
      controls.stop()
      window.clearTimeout(timer)
      document.body.style.overflow = ''
    }
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-accent p-6 text-accent-ink sm:p-10"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-start justify-between text-[11px] uppercase tracking-[0.22em]">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              {site.name}
            </motion.span>
            <span className="opacity-60">Portfolio</span>
          </div>
          <div className="flex items-end justify-between gap-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-[24ch] pb-3 text-[13px] font-medium leading-snug sm:text-[15px]"
            >
              Developer, designer, footballer and co-founder.
            </motion.p>
            <p className="font-display tabular-nums text-[88px] leading-[0.8] sm:text-[148px]">{count}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
