'use client'

import { motion } from 'framer-motion'
import { Lock, ExternalLink, Code, Trophy } from 'lucide-react'
import { SiGithub, SiLeetcode } from 'react-icons/si'
import { CURRENT_PROJECT, SOCIALS } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          title="Projects & Code"
          subtitle="My current work and where I sharpen my craft."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Current project */}
          <Reveal>
            <div className="glass relative h-full overflow-hidden rounded-2xl p-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/15 blur-2xl" />
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  {CURRENT_PROJECT.status}
                </span>
                <Lock className="h-4 w-4 text-muted-foreground" />
              </div>
              <h3 className="mt-4 font-heading text-2xl font-semibold">
                {CURRENT_PROJECT.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {CURRENT_PROJECT.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {CURRENT_PROJECT.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-card/60 px-2.5 py-1 font-mono text-xs text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6">
            {/* GitHub */}
            <Reveal delay={0.1}>
              <div className="glass group flex h-full flex-col justify-between rounded-2xl p-8">
                <div>
                  <SiGithub className="h-8 w-8 text-foreground" />
                  <h3 className="mt-4 font-heading text-xl font-semibold">
                    Open Source & Repositories
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Explore my code, side projects, and experiments on GitHub.
                  </p>
                </div>
                <motion.a
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 4 }}
                  className="mt-5 inline-flex items-center gap-2 self-start rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-secondary hover:text-secondary"
                >
                  <Code className="h-4 w-4" />
                  View GitHub
                  <ExternalLink className="h-3.5 w-3.5" />
                </motion.a>
              </div>
            </Reveal>

            {/* LeetCode */}
            <Reveal delay={0.2}>
              <div className="glass group flex h-full flex-col justify-between rounded-2xl p-8">
                <div>
                  <SiLeetcode className="h-8 w-8 text-secondary" />
                  <h3 className="mt-4 font-heading text-xl font-semibold">
                    Problem Solving
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Continuously improving problem-solving skills through
                    LeetCode practice and Data Structures &amp; Algorithms.
                  </p>
                </div>
                <motion.a
                  href={SOCIALS.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 4 }}
                  className="mt-5 inline-flex items-center gap-2 self-start rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  <Trophy className="h-4 w-4" />
                  View LeetCode
                  <ExternalLink className="h-3.5 w-3.5" />
                </motion.a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
