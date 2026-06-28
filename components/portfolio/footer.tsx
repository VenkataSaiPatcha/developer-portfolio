'use client'

import { ArrowUp, Mail } from 'lucide-react'
import { SiGithub, SiLeetcode } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa'
import { SOCIALS } from '@/lib/data'

const SOCIAL_LINKS = [
  { icon: SiGithub, href: SOCIALS.github, label: 'GitHub' },
  { icon: FaLinkedinIn, href: SOCIALS.linkedin, label: 'LinkedIn' },
  { icon: SiLeetcode, href: SOCIALS.leetcode, label: 'LeetCode' },
  { icon: Mail, 
     href: `https://mail.google.com/mail/?view=cm&fs=1&to=${SOCIALS.email}`,
    label: 'Email' },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#home" className="font-mono text-lg font-semibold text-gradient">
          Venkata Sai Patcha
        </a>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-secondary hover:text-secondary"
            >
              <s.icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground">
          © 2026 Venkata Sai Patcha. All Rights Reserved.
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-muted-foreground transition-colors hover:border-secondary hover:text-secondary"
        >
          <ArrowUp className="h-4 w-4" />
          Back to top
        </a>
      </div>
    </footer>
  )
}
