import { motion } from 'motion/react'
import {
  ArrowUpRight,
  Braces,
  Code2,
  Coffee,
  Database,
  GitBranch,
  GraduationCap,
  Layers,
  Palette,
  PenTool,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react'
import type { ReactNode } from 'react'

import { creativeSkills, projects, site, technicalSkills, type Project, type Skill } from '../../data/site'
import { BallIcon, GitHubIcon, InstagramIcon } from '../components/icons'
import { Lines, Reveal } from '../components/motion'
import { useLocalTime } from '../components/Nav'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Beyond />
    </>
  )
}

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-faint">
      <span className="text-accent">{index}</span>
      <span className="h-px w-10 bg-line-strong" />
      <span>{title}</span>
    </div>
  )
}

function Hero() {
  const time = useLocalTime()
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-28">
      <HeroBackdrop />
      <div className="relative mx-auto w-full max-w-[1360px] px-5 pb-10 sm:px-8 sm:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10.5px] uppercase tracking-[0.22em] text-muted sm:text-[11.5px]"
        >
          <span className="inline-flex items-center gap-2">
            <span className="round size-1.5 rounded-full bg-accent shadow-[0_0_14px_2px] shadow-accent/40" />
            Available for work
          </span>
          <span className="h-px w-8 bg-line-strong" />
          <span>{site.location}</span>
          <span className="hidden tabular-nums sm:inline">· {time} IST</span>
        </motion.div>

        <AnimatedName />

        <motion.ul
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease }}
          className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10.5px] uppercase tracking-[0.16em] text-muted sm:gap-x-4 sm:text-[12px]"
        >
          {site.roles.map((role) => (
            <li key={role} className="flex items-center gap-3 sm:gap-4">
              <span className="round size-1 rounded-full bg-accent/80" />
              {role}
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease }}
          className="mt-9 grid gap-8 border-t border-line pt-7 sm:mt-12 sm:pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end"
        >
          <p className="max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[17px]">{site.intro}</p>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex h-12 items-center gap-2 rounded-control bg-accent px-5 text-[14px] font-medium text-accent-ink transition-colors hover:bg-[#d7ff74]"
            >
              Email me
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-control border border-line-strong px-5 text-[14px] font-medium text-fg transition-colors hover:border-fg/40 hover:bg-surface"
            >
              See my work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// The name rises one letter at a time. Each letter turns lime on hover, and a
// thin accent rule draws in once the last letter has landed.
function AnimatedName() {
  let order = 0
  return (
    <h1 className="mt-7 sm:mt-9" aria-label={site.name}>
      {['Dhruv', 'Melekar'].map((word, wordIndex) => (
        <span key={word} aria-hidden className="block overflow-hidden pb-[0.08em] pt-[0.1em] -mb-[0.08em] -mt-[0.1em]">
          {word.split('').map((letter, letterIndex) => (
            <motion.span
              key={letterIndex}
              className="font-display-wide inline-block text-[clamp(66px,15vw,214px)] uppercase transition-colors duration-300 hover:text-accent"
              initial={{ y: '115%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.16 + order++ * 0.05, ease }}
            >
              {letter}
            </motion.span>
          ))}
          {wordIndex === 1 && (
            <motion.span
              aria-hidden
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1, type: 'spring', stiffness: 240, damping: 16 }}
              className="round mb-[0.14em] ml-1 inline-block size-3 rounded-full bg-accent sm:ml-3 sm:size-4"
            />
          )}
        </span>
      ))}
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.85, ease }}
        className="mt-6 block h-px w-full origin-left bg-gradient-to-r from-accent/70 via-line-strong to-transparent sm:mt-8"
      />
    </h1>
  )
}

function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_30%,#000_5%,transparent_72%)]" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease }}
        className="absolute inset-0"
      >
        <div className="animate-drift-a absolute -top-[22%] right-[-16%] size-[70vw] max-h-[860px] max-w-[860px] rounded-full bg-[radial-gradient(closest-side,rgb(200_247_81/0.18),transparent)] blur-2xl" />
        <div className="animate-drift-b absolute bottom-[-18%] left-[-16%] size-[62vw] max-h-[720px] max-w-[720px] rounded-full bg-[radial-gradient(closest-side,rgb(120_110_255/0.14),transparent)] blur-2xl" />
        <div className="absolute bottom-[6%] right-[16%] size-[34vw] max-h-[420px] max-w-[420px] rounded-full bg-[radial-gradient(closest-side,rgb(255_180_100/0.08),transparent)] blur-2xl" />
      </motion.div>
      <div className="grain absolute inset-0" />
      <div className="absolute right-[4%] top-[15%] hidden size-[236px] place-items-center xl:grid">
        <div className="round absolute inset-0 rounded-full border border-line-strong/70" />
        <div className="animate-spin-slow round absolute inset-5 rounded-full border border-dashed border-line-strong/60" />
        <div className="round absolute inset-11 rounded-full border border-line" />
        <span className="font-display-wide text-[52px] text-fg/85">DM</span>
        <span className="round absolute -right-1 top-1/2 size-2 rounded-full bg-accent" />
      </div>
    </div>
  )
}

function Marquee() {
  return (
    <div className="overflow-hidden border-y border-line bg-surface/50 py-4" aria-hidden>
      <ul className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[...site.marquee, ...site.marquee].map((item, i) => (
          <li key={i} className="flex items-center gap-8">
            <span className="font-display text-[24px] text-fg/80 sm:text-[30px]">{item}</span>
            <span className="size-1.5 rotate-45 bg-accent" />
          </li>
        ))}
      </ul>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 sm:py-28">
        <SectionLabel index="01" title="About me" />
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <Lines
              as="h2"
              className="font-display text-[clamp(36px,5.4vw,72px)]"
              lines={[
                'Technology, design',
                'and the game.',
                <>I do all <span className="text-accent">three</span>.</>,
              ]}
            />
            <Reveal delay={0.15} className="mt-8 flex max-w-2xl flex-col gap-5 text-[15.5px] leading-relaxed text-muted sm:text-[17px]">
              {site.about.map((paragraph) => (
                <p key={paragraph} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
          <div>
            <Reveal delay={0.1}>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line">
                {site.facts.map((fact) => (
                  <div key={fact.label} className="bg-bg p-4 sm:p-5">
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-faint">{fact.label}</dt>
                    <dd className="mt-2 text-[13.5px] leading-snug text-fg sm:text-[15px]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.2} className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.18em] text-faint">Interests</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {site.interests.map((interest) => (
                  <li key={interest} className="round rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] text-muted">
                    {interest}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

const skillIcons: Record<Skill['icon'], ReactNode> = {
  markup: <Code2 className="size-[18px]" />,
  style: <Palette className="size-[18px]" />,
  script: <Braces className="size-[18px]" />,
  java: <Coffee className="size-[18px]" />,
  python: <Terminal className="size-[18px]" />,
  php: <Server className="size-[18px]" />,
  database: <Database className="size-[18px]" />,
  git: <GitBranch className="size-[18px]" />,
  github: <GitHubIcon className="size-[18px]" />,
  design: <PenTool className="size-[18px]" />,
  poster: <Layers className="size-[18px]" />,
  logo: <Sparkles className="size-[18px]" />,
}

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  return (
    <Reveal delay={(index % 4) * 0.05} className="h-full">
      <div className="group flex h-full min-h-[186px] flex-col justify-between rounded-card border border-line bg-bg p-5 transition-colors duration-300 hover:border-accent/40 sm:min-h-[200px]">
        <div className="flex items-start justify-between gap-3">
          <span className="grid size-10 place-items-center rounded-[11px] border border-line bg-surface text-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent">
            {skillIcons[skill.icon]}
          </span>
          <span className="text-[9.5px] uppercase tracking-[0.16em] text-faint">{skill.category}</span>
        </div>
        <div className="mt-8">
          <h4 className="font-display text-[22px] sm:text-[24px]">{skill.name}</h4>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{skill.note}</p>
        </div>
      </div>
    </Reveal>
  )
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-b border-line bg-surface/40">
      <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 sm:py-28">
        <SectionLabel index="02" title="Skills" />
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Lines as="h2" className="font-display text-[clamp(36px,5vw,64px)]" lines={['What I work with']} />
          <Reveal className="max-w-sm text-[14.5px] leading-relaxed text-muted">
            <p>A growing toolkit. I learn by building real projects, then keep what works.</p>
          </Reveal>
        </div>

        <h3 className="mt-12 text-[10px] uppercase tracking-[0.2em] text-faint">Technical</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {technicalSkills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>

        <h3 className="mt-12 text-[10px] uppercase tracking-[0.2em] text-faint">Creative</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {creativeSkills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const body = (
    <>
      <div className="relative overflow-hidden border-b border-line" style={{ background: project.tint }}>
        <div className="relative aspect-[16/10]">
          <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:56px_100%]" />
          <div className="round absolute -right-20 -top-20 size-72 rounded-full border border-white/10" />
          <div className="round absolute right-7 top-7 grid size-20 place-items-center rounded-full border border-white/15 bg-black/25 backdrop-blur-sm sm:size-24">
            <span className="font-display text-[38px] leading-none text-accent sm:text-[44px]">{project.title.trim()[0]}</span>
          </div>
          <span className="absolute left-5 top-5 text-[10px] uppercase tracking-[0.18em] text-white/45">
            Project 0{index + 1}
          </span>
          <span className="font-display-wide text-stroke absolute bottom-4 left-5 text-[clamp(64px,8vw,104px)] leading-[0.8]">
            0{index + 1}
          </span>
          <span className="absolute bottom-5 right-5 inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-black/20 text-white/70 transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-faint">{project.category}</p>
          <h3 className="mt-2 font-display text-[25px] leading-[1.05] text-balance sm:text-[30px]">{project.title}</h3>
          <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-muted">{project.summary}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="round rounded-full border border-line px-2.5 py-1 text-[10.5px] text-faint">
              {tag}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5 text-[11.5px] text-muted transition-colors group-hover:text-accent">
            {project.linkLabel ?? 'Academic project'}
            {project.href && <ArrowUpRight className="size-3.5" />}
          </span>
        </div>
      </div>
    </>
  )

  const classes = cx(
    'group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-colors duration-300 hover:border-line-strong',
  )

  return (
    <Reveal delay={(index % 2) * 0.05} className="h-full">
      {project.href ? (
        <a href={project.href} target="_blank" rel="noreferrer" className={classes}>
          {body}
        </a>
      ) : (
        <div className={classes}>{body}</div>
      )}
    </Reveal>
  )
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 sm:py-28">
        <SectionLabel index="03" title="Selected work" />
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Lines as="h2" className="font-display text-[clamp(36px,5vw,64px)]" lines={['Projects']} />
          <Reveal className="max-w-sm text-[14.5px] leading-relaxed text-muted">
            <p>Academic builds, a real club and design work. Each one taught me something I use now.</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <Reveal className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>More code and experiments live on GitHub.</p>
          <a
            href={site.socials[0].href}
            target="_blank"
            rel="noreferrer"
            className="link-draw inline-flex items-center gap-1.5 text-fg transition-colors hover:text-accent"
          >
            <GitHubIcon className="size-4" />
            github.com/dhruvmelekar10
            <ArrowUpRight className="size-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function Education() {
  const { college, url, degree, year, short, status } = site.education
  const rows = [
    ['Academic year', year],
    ['College', `${short}, Mumbai`],
    ['Degree', 'B.Sc. IT'],
    ['Location', site.location],
  ]
  return (
    <section id="education" className="scroll-mt-24 border-b border-line bg-surface/40">
      <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
          <div>
            <SectionLabel index="04" title="Education" />
            <Lines
              as="h2"
              className="mt-6 font-display text-[clamp(36px,5vw,64px)]"
              lines={['Learning the', 'foundations.']}
            />
            <Reveal className="mt-6 max-w-sm text-[14.5px] leading-relaxed text-muted">
              <p>A formal base in information technology, with the rest learned by building.</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <article className="relative overflow-hidden rounded-card border border-line bg-bg p-6 sm:p-9">
              <div className="relative flex items-center justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-[12px] border border-line bg-surface text-accent">
                  <GraduationCap className="size-5" />
                </span>
                <span className="round inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-accent">
                  <span className="round size-1.5 rounded-full bg-accent" />
                  {status}
                </span>
              </div>
              <h3 className="relative mt-9 max-w-lg font-display text-[27px] leading-[1.06] sm:text-[37px]">
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-start gap-2 transition-colors hover:text-accent"
                >
                  {college}
                  <ArrowUpRight className="mt-1.5 size-5 shrink-0 text-faint transition-colors group-hover:text-accent" />
                </a>
              </h3>
              <p className="relative mt-3 text-[14.5px] text-muted">{degree}</p>
              <dl className="relative mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line">
                {rows.map(([label, value]) => (
                  <div key={label} className="bg-surface p-4">
                    <dt className="text-[9.5px] uppercase tracking-[0.16em] text-faint">{label}</dt>
                    <dd className="mt-1.5 text-[13.5px] text-fg">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Beyond() {
  const club = site.socials.find((social) => social.label === 'DYFC')
  const pillars = [
    { title: 'Co-Founder', body: 'Help set the direction of the club and keep it moving.' },
    { title: 'Training', body: 'The club trains young players aged 8 to 15.' },
    { title: 'Design', body: 'Posters, identity and the club’s social media presence.' },
  ]
  return (
    <section id="dyfc" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 sm:py-28">
        <SectionLabel index="05" title="Beyond the screen" />
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <Lines
              as="h2"
              className="font-display text-[clamp(36px,5.2vw,68px)]"
              lines={['Co-founder of', <>DYFC<span className="text-accent">.</span></>]}
            />
            <Reveal className="mt-6 max-w-lg text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
              <p>
                Dhruv Yogesh Football Club is a training club for young players in Mumbai, aged 8 to 15. We build skill,
                discipline and a real love for the game.
              </p>
              <p className="mt-4">
                Running a club is entrepreneurship in its purest form: find the people, plan the sessions, design the
                brand and do the work. It keeps me sharp for every project I take on.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={club?.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-11 items-center gap-2 rounded-control bg-accent px-5 text-[13.5px] font-medium text-accent-ink transition-colors hover:bg-[#d7ff74]"
              >
                <InstagramIcon className="size-4" />
                Club on Instagram
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <span className="inline-flex items-center gap-2 text-[12.5px] text-faint">
                <BallIcon className="size-4 text-accent" />
                Ages 8–15 · Mumbai
              </span>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <figure className="relative overflow-hidden rounded-image border border-line">
              <img
                src="/images/dyfc.jpg"
                alt="Floodlit football pitch at night with white line markings"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent" />
              <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-[12px] border border-white/10 bg-black/30 px-4 py-3 text-[10px] uppercase tracking-[0.16em] text-white/80 backdrop-blur">
                <span className="inline-flex items-center gap-2">
                  <BallIcon className="size-4 text-accent" />
                  Dhruv Yogesh FC
                </span>
                <span>Est. Mumbai</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.06}>
              <div className="h-full rounded-card border border-line bg-surface p-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-accent">{pillar.title}</p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

