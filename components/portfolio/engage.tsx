'use client'

import { motion } from 'framer-motion'
import { Bot, CalendarClock, Sparkles, ArrowRight } from 'lucide-react'
import { SOCIALS } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

export function Engage() {
  return (
    <section id="ai-assistant" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          title="Let's Connect"
          subtitle="Chat with my AI assistant or book time directly on my calendar."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* AI Assistant */}
          <Reveal>
            <div className="glass relative h-full overflow-hidden rounded-2xl p-8">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground glow-primary">
                <Bot className="h-7 w-7" />
              </span>
              <h3 className="mt-5 flex items-center gap-2 font-heading text-2xl font-semibold">
                Ask My AI Assistant
                <Sparkles className="h-5 w-5 text-accent" />
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                Chat with my AI assistant to explore my experience, 
                technical expertise, projects, certifications, 
                and career journey.
              </p>
              <motion.a
                href={SOCIALS.aiAssistant}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-6 py-3 font-medium text-primary-foreground transition-all hover:glow-primary"
              >
                Launch AI Assistant
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </div>
          </Reveal>

          {/* Calendar booking */}
          <Reveal delay={0.15}>
            <div className="glass relative h-full overflow-hidden rounded-2xl p-8">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/15 blur-3xl" />
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-accent text-accent-foreground glow-secondary">
                <CalendarClock className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-heading text-2xl font-semibold">
                Schedule a Meeting
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                Want to discuss an opportunity or collaboration? Grab a slot on
                my calendar for a focused career discussion.
              </p>
              <motion.a
                href={SOCIALS.calBooking}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-secondary/40 bg-card/40 px-6 py-3 font-medium transition-all hover:border-secondary hover:glow-secondary"
              >
                Book a Career Discussion
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
