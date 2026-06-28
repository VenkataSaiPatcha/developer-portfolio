'use client'

import { Award, BadgeCheck } from 'lucide-react'
import { CERTIFICATIONS } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <div className="pointer-events-none absolute left-1/4 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          title="Certifications"
          subtitle="Credentials that back up my technical expertise."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 0.1}>
              <div className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-accent/40">
                {/* certificate placeholder banner */}
                <div className="mb-5 flex h-32 items-center justify-center rounded-xl border border-dashed border-border bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
                  <Award className="h-12 w-12 text-secondary/70 transition-transform group-hover:scale-110" />
                </div>
                <div className="flex items-start gap-2">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <h3 className="font-heading font-semibold leading-snug">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 font-mono text-xs text-secondary">
                      {cert.year}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
