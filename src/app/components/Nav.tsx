import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { site } from '../../data/site'
import { cx } from '../lib/cx'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Football', href: '#dyfc' },
  { label: 'Contact', href: '#contact' },
]

export function useLocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: site.timezone,
        }).format(new Date()),
      )
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export function Nav() {
  const time = useLocalTime()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const elements = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => Boolean(el))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        scrolled && !open && 'border-b border-line bg-bg/85 backdrop-blur-xl',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 sm:h-20 sm:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
          <span className="grid size-9 place-items-center rounded-[10px] bg-accent text-[12px] font-semibold tracking-wide text-accent-ink">
            {site.initials}
          </span>
          <span className="text-[15px] font-medium tracking-tight">{site.name}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Sections">
          {links.slice(0, 5).map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? 'true' : undefined}
              className={cx(
                'relative text-[13.5px] transition-colors',
                active === l.href ? 'text-fg' : 'text-muted hover:text-fg',
              )}
            >
              {l.label}
              <span
                className={cx(
                  'round absolute -bottom-1.5 left-0 size-1 rounded-full bg-accent transition-opacity duration-300',
                  active === l.href ? 'opacity-100' : 'opacity-0',
                )}
              />
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex h-9 items-center rounded-[10px] border border-line-strong px-4 text-[13.5px] font-medium transition-colors hover:border-accent hover:text-accent"
          >
            Let’s talk
          </a>
          <span className="hidden text-[12px] tabular-nums text-faint lg:inline">{time} IST</span>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="relative z-50 grid size-10 place-items-center rounded-[10px] border border-line text-fg md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-bg/97 backdrop-blur-xl md:hidden"
          >
            <div className="flex h-full flex-col justify-center px-6 pb-14 pt-20">
              <nav className="flex flex-col" aria-label="Sections">
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.05 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-baseline justify-between border-b border-line py-4"
                  >
                    <span className="font-display text-[32px]">{l.label}</span>
                    <span className="text-[11px] tabular-nums text-faint">0{i + 1}</span>
                  </motion.a>
                ))}
              </nav>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-10 flex flex-col gap-2 text-[13px] text-muted"
              >
                <a href={`mailto:${site.email}`} className="link-draw text-[15px] text-fg">
                  {site.email}
                </a>
                <p>
                  {site.location} · {time} IST
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
