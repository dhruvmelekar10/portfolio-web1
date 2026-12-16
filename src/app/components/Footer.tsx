import { ArrowUpRight, Mail, MapPin } from 'lucide-react'

import { site } from '../../data/site'
import { BallIcon, GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from './icons'
import { Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'

const icons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
  DYFC: BallIcon,
}

export function Footer() {
  const time = useLocalTime()
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-[1360px] px-5 pb-8 pt-20 sm:px-8 sm:pt-28">
        <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-faint">
          <span className="text-accent">06</span>
          <span className="h-px w-10 bg-line-strong" />
          <span>Contact</span>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
          <div>
            <Lines
              as="h2"
              className="font-display text-[clamp(40px,6.6vw,94px)]"
              lines={['Let’s build', <>something <span className="text-accent">good</span>.</>]}
            />
            <Reveal delay={0.15} className="mt-7 max-w-md text-[14.5px] leading-relaxed text-muted">
              <p>Open to internships, freelance design work and software projects. Email or WhatsApp is the fastest way to reach me.</p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="flex flex-col gap-4">
            <Magnetic className="w-full">
              <a
                href={`mailto:${site.email}`}
                className="group flex h-14 w-full items-center justify-between gap-3 rounded-control bg-accent px-5 text-[13.5px] font-medium text-accent-ink transition-colors hover:bg-[#d7ff74] sm:text-[14.5px]"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <Mail className="size-4 shrink-0" />
                  <span className="truncate">{site.email}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <Magnetic className="w-full">
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-14 w-full items-center justify-between gap-3 rounded-control border border-line-strong bg-surface px-5 text-[13.5px] font-medium text-fg transition-colors hover:border-accent/50 hover:bg-surface-2 sm:text-[14.5px]"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <WhatsAppIcon className="size-4 shrink-0 text-accent" />
                  <span className="truncate">Chat on WhatsApp · {site.whatsapp.number}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <p className="flex items-center gap-2 text-[12.5px] text-muted">
              <MapPin className="size-3.5 text-faint" />
              {site.region}
            </p>
            <p className="text-[12.5px] text-faint">{site.availability}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {site.socials.map((social, i) => {
            const Icon = icons[social.label as keyof typeof icons]
            return (
              <Reveal key={social.label} delay={i * 0.05}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full items-center justify-between gap-3 rounded-card border border-line bg-surface p-4 transition-colors duration-300 hover:border-accent/40 hover:bg-surface-2"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-[11px] border border-line bg-bg text-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent">
                      {Icon && <Icon className="size-[17px]" />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13.5px] font-medium">{social.label}</span>
                      <span className="block truncate text-[11.5px] text-faint">{social.handle}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-16 grid gap-3 border-t border-line pt-7 text-[11.5px] text-faint sm:grid-cols-3 sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="sm:text-center">
            {site.location} · {time} IST
          </p>
          <a
            href="#top"
            className="link-draw inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg sm:justify-self-end"
          >
            Back to top
            <ArrowUpRight className="size-3.5 -rotate-45" />
          </a>
        </div>
      </div>
    </footer>
  )
}
