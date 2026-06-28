'use client'

import {
  Layers,
  Server,
  Network,
  Boxes,
  Database,
  Building2,
  Gauge,
  Plug,
  FileText,
} from 'lucide-react'
import { SERVICES } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

const ICONS = [
  Layers,
  Server,
  Network,
  Boxes,
  Database,
  Building2,
  Gauge,
  Plug,
  FileText,
]

export function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          title="Services"
          subtitle="What I can help you build and deliver."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <Reveal key={service.title} delay={(i % 3) * 0.08}>
                <div className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-2 hover:border-primary/40">
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
                  <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-primary-foreground transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
