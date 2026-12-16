'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'

// ── Reveal wrapper — muncul saat masuk viewport ───────────────
function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1] as const,
      }}
    >
      {children}
    </motion.div>
  )
}

// ── Garis pemisah antar chapter ───────────────────────────────
function ChapterDivider({ num, title }: { num: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div ref={ref} className="about__chapter">
      <motion.span
        className="label about__chapter-num"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {num}
      </motion.span>
      <motion.div
        className="about__chapter-line"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
        style={{ transformOrigin: 'left' }}
      />
      <motion.span
        className="label about__chapter-title"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        {title}
      </motion.span>
    </div>
  )
}

// ── Skill item ────────────────────────────────────────────────
function SkillItem({ label, level }: { label: string; level: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref} className="about__skill">
      <div className="about__skill-header">
        <span className="about__skill-label label">{label}</span>
        <span className="about__skill-pct label">{level}%</span>
      </div>
      <div className="about__skill-track">
        <motion.div
          className="about__skill-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
        />
      </div>
    </div>
  )
}

// ── Halaman utama ─────────────────────────────────────────────
export default function AboutPage() {
  return (
    <div className="about">

      {/* ── HERO ABOUT ── */}
      <section className="about__hero">
        <div className="container-narrow">
          <motion.p
            className="label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            about — who i am
          </motion.p>

          <motion.div
            className="about__hero-line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
            style={{ transformOrigin: 'left' }}
          />

          <motion.h1
            className="display about__hero-title"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
          >
            Who<br />
            <em className="display-italic">am I?</em>
          </motion.h1>

          <motion.p
            className="about__hero-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          >
            Muhamad Rizky Setiawan.
          </motion.p>
        </div>
      </section>

      {/* ── CHAPTER 01 — ASAL MUASAL ── */}
      <section className="about__section">
        <div className="container-narrow">
          <ChapterDivider num="01" title="origins" />

          <Reveal delay={0.1}>
            <p className="about__body">
              I&apos;m Muhamad Rizky Setiawan, born and raised in Bogor.
              I&apos;m currently in the Software Engineering and Game
              Development program at SMK Amaliah Ciawi, focusing on
              modern web application development.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="about__body">
              What I enjoy most about this work is seeing an idea turn
              into a product people can actually use. That&apos;s why I&apos;m
              drawn to frontend, backend, databases, and user experience
              — all connected in one complete product.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── CHAPTER 02 — PERJALANAN ── */}
      <section className="about__section">
        <div className="container-narrow">
          <ChapterDivider num="02" title="journey" />

          <div className="about__timeline">
            {[
              {
                year: '2024',
                event: 'Got to know HTML, CSS, and the basics of web development through school.',
                accent: false,
              },
              {
                year: '2024',
                event: 'Built my first website for school assignments and projects.',
                accent: false,
              },
              {
                year: '2025',
                event: 'Started going deeper into JavaScript, React, and Next.js.',
                accent: true,
              },
              {
                year: '2025',
                event: 'Built various personal projects and learned full-stack development.',
                accent: false,
              },
              {
                year: '2026',
                event: 'Doing an internship (PKL) and contributing to real web application development.',
                accent: true,
              },
              {
                year: 'now',
                event: 'Continuing to learn and build more complex, useful digital products.',
                accent: false,
              },
            ].map(({ year, event, accent }, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <div className={`about__timeline-item${accent ? ' about__timeline-item--accent' : ''}`}>
                  <span className="about__timeline-year label">{year}</span>
                  <div className="about__timeline-dot" aria-hidden="true" />
                  <p className="about__timeline-event">{event}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHAPTER 03 — KEAHLIAN ── */}
      <section className="about__section">
        <div className="container-narrow">
          <ChapterDivider num="03" title="skills" />

          <div className="about__skills-grid">
            <div>
              <Reveal>
                <p className="label" style={{ marginBottom: '1.5rem', color: 'var(--color-ink-500)' }}>
                  — technologies
                </p>
              </Reveal>
              {[
                { label: 'React / Next.js', level: 90 },
                { label: 'TypeScript', level: 80 },
                { label: 'CSS / Tailwind / Bootstrap', level: 60 },
                { label: 'Node.js', level: 52 },
                { label: 'NestJS', level: 60 },
                { label: 'Python', level: 60 },
                { label: 'Pandas', level: 50 },
                { label: 'NumPy', level: 50 },
                { label: 'LLM AI Engineering', level: 20 },
                { label: 'Flutter', level: 30 },
                { label: 'Framer Motion', level: 48 },
                { label: 'Laravel', level: 68 },
                { label: 'Git & Version Control', level: 75 },
              ].map((s) => (
                <SkillItem key={s.label} {...s} />
              ))}
            </div>

            <div>
              <Reveal>
                <p className="label" style={{ marginBottom: '1.5rem', color: 'var(--color-ink-500)' }}>
                  — engineering &amp; design
                </p>
              </Reveal>
              {[
                { label: 'UI / UX Design', level: 65 },
                { label: 'REST API', level: 70 },
                { label: 'Database Design', level: 60 },
                { label: 'Problem Solving', level: 75 },
              ].map((s) => (
                <SkillItem key={s.label} {...s} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CHAPTER 04 — FOKUS SAAT INI ── */}
      <section className="about__section">
        <div className="container-narrow">
          <ChapterDivider num="04" title="current focus" />

          <Reveal delay={0.1}>
            <p className="about__body">
              I&apos;m currently focused on learning Next.js, TypeScript, Node.js,
              Laravel, and other full-stack technologies — while actively
              building personal projects as my most effective way to learn.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="about__body">
              Beyond the web, I&apos;ve started exploring AI, Python, and data
              processing. The principle I hold is simple: a new technology
              is useful only if it solves a real problem.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── PENUTUP ── */}
      <section className="about__closing">
        <div className="container-narrow">
          <Reveal>
            <div className="about__closing-inner">
              <div className="divider-short" />
              <p className="display-italic about__closing-text">
                Open to discussions, collaboration,<br />
                and new project opportunities.
              </p>
              <p className="about__body" style={{ marginTop: '1.25rem' }}>
                If you&apos;d like to exchange ideas about technology or have
                something you want to build, feel free to reach out.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
                <Link href="/contact" className="btn">get in touch</Link>
                <Link href="/projects" className="btn btn-ghost">view projects →</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  )
}