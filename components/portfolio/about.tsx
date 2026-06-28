'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  CheckCircle2,
  GraduationCap,
  Cpu,
  Code2,
  Award,
  Briefcase,
} from 'lucide-react'
import { ABOUT_HIGHLIGHTS, STATS, EDUCATION } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

const STAT_ICONS = [Briefcase, Cpu, Award, Code2]

export function About() {
  const statsRef = useRef(null)
  const inView = useInView(statsRef, { once: true, margin: '-60px' })

  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          title="About Me"
          subtitle="Software Engineer specializing in Java and enterprise application development."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="glass h-full rounded-2xl p-8">
              <p className="leading-relaxed text-muted-foreground">
                I design and build enterprise-grade applications with a strong
                focus on clean architecture, maintainable code, and reliable
                backend systems. My tool kit centers on Java and Spring Boot,
                complemented by modern frontend skills to deliver complete
                solutions.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ABOUT_HIGHLIGHTS.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-2 text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                    <span className="text-foreground/90">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Education timeline card */}
          <Reveal delay={0.15}>
            <div className="glass relative h-full overflow-hidden rounded-2xl p-8">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-secondary/10 blur-2xl" />
              <h3 className="mb-6 flex items-center gap-2 font-heading text-xl font-semibold">
                <GraduationCap className="h-6 w-6 text-secondary" />
                Education
              </h3>
              <div className="relative border-l-2 border-primary/40 pl-6">
                <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-gradient-to-br from-primary to-secondary glow-primary" />
                <p className="font-mono text-sm text-accent">
                  {EDUCATION.year}
                </p>
                <h4 className="mt-1 font-heading text-lg font-semibold">
                  {EDUCATION.degree}
                </h4>
                <p className="text-sm text-secondary">{EDUCATION.field}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {EDUCATION.institution}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 text-sm">
                  <span className="text-muted-foreground">CGPA</span>
                  <span className="font-semibold text-accent">
                    {EDUCATION.cgpa}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {STATS.map((stat, i) => {
            const Icon = STAT_ICONS[i]
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass group rounded-2xl p-6 text-center transition-all hover:-translate-y-1 hover:glow-secondary"
              >
                <Icon className="mx-auto mb-3 h-7 w-7 text-secondary transition-transform group-hover:scale-110" />
                <p className="font-heading text-3xl font-bold text-gradient">
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  {stat.label}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
