'use client'

import { motion } from 'framer-motion'
import { Briefcase, ChevronRight } from 'lucide-react'
import { EXPERIENCE } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="pointer-events-none absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          title="Experience"
          subtitle="My professional journey building real-world enterprise software."
        />

        <div className="relative ml-3 border-l-2 border-border pl-8 sm:ml-6">
          {EXPERIENCE.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.1}>
              <div className="relative pb-4">
                <span className="absolute -left-[42px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary glow-primary sm:-left-[49px]">
                  <Briefcase className="h-3.5 w-3.5 text-primary-foreground" />
                </span>

                <div className="glass rounded-2xl p-6 transition-all hover:-translate-y-1 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-xl font-semibold">
                      {job.role}
                    </h3>
                    {job.current ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                        Current
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 font-medium text-secondary">
                    {job.company}
                  </p>
                  <p className="mt-1 font-mono text-sm text-muted-foreground">
                    {job.period}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {job.responsibilities.map((r, idx) => (
                      <motion.li
                        key={r}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.06 }}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{r}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
