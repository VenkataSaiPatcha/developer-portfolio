'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Download, Mail, FolderGit2 } from 'lucide-react'
import { TYPING_ROLES } from '@/lib/data'

function useTyping(words: string[]) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index % words.length]
    const speed = deleting ? 45 : 90
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1)
        setText(next)
        if (next === current) {
          setTimeout(() => setDeleting(true), 1400)
        }
      } else {
        const next = current.slice(0, text.length - 1)
        setText(next)
        if (next === '') {
          setDeleting(false)
          setIndex((i) => i + 1)
        }
      }
    }, speed)
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words])

  return text
}

const CODE_LINES = [
  'const developer = {',
  '  name: "Venkata Sai Patcha",',
  '  role: "Full Stack Java Developer",',
  '  stack: ["Java", "Spring Boot", "React"],',
  '  passion: "scalable systems",',
  '};',
]

export function Hero() {
  const typed = useTyping(TYPING_ROLES)

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* ambient glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 font-mono text-sm text-secondary"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Venkata Sai <span className="text-gradient">Patcha</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 flex items-center gap-2 font-mono text-lg text-muted-foreground sm:text-xl"
          >
            <span className="text-accent">&gt;</span>
            <span className="text-foreground">{typed}</span>
            <span className="inline-block h-6 w-[2px] animate-pulse bg-secondary" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground"
          >
            I am a Full Stack Java Developer currently working on enterprise
            applications. I enjoy building scalable software, designing robust
            backend systems, solving real-world problems, and continuously
            learning modern technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-6 py-3 font-medium text-primary-foreground transition-all hover:glow-primary hover:brightness-110"
            >
              <Download className="h-5 w-5 transition-transform group-hover:translate-y-0.5" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-secondary/40 bg-card/40 px-6 py-3 font-medium text-foreground transition-all hover:border-secondary hover:glow-secondary"
            >
              <Mail className="h-5 w-5" />
              Contact Me
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-medium text-muted-foreground transition-all hover:text-foreground"
            >
              <FolderGit2 className="h-5 w-5" />
              View Projects
            </a>
          </motion.div>
        </div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* terminal code card */}
          <div className="glass mb-6 rounded-xl p-4 font-mono text-xs shadow-2xl shadow-black/40 sm:text-sm">
            <div className="mb-3 flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-destructive/80" />
              <span className="h-3 w-3 rounded-full bg-secondary/80" />
              <span className="h-3 w-3 rounded-full bg-accent/80" />
              <span className="ml-2 text-muted-foreground">developer.ts</span>
            </div>
            {CODE_LINES.map((line, i) => (
              <motion.div
                key={line}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
                className="whitespace-pre text-muted-foreground"
              >
                <span className="mr-3 select-none text-border">{i + 1}</span>
                <span
                  className={
                    line.includes('"')
                      ? 'text-foreground'
                      : 'text-secondary'
                  }
                >
                  {line}
                </span>
              </motion.div>
            ))}
          </div>

          {/* profile with glowing border */}
          <div className="relative mx-auto h-64 w-64 sm:h-72 sm:w-72">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#3b82f6,#06b6d4,#22c55e,#3b82f6)] blur-[2px]"
            />
            <div className="absolute inset-[3px] rounded-full bg-background" />
            <div className="absolute inset-[7px] overflow-hidden rounded-full">
              <Image
                src="/profile.png"
                alt="Portrait of Venkata Sai Patcha"
                fill
                priority
                sizes="288px"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
