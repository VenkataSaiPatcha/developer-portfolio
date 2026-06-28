'use client'

import { Reveal } from './reveal'

interface SectionHeadingProps {
  index: string
  title: string
  subtitle?: string
}

export function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 flex flex-col items-center text-center">
      <span className="mb-3 font-mono text-sm text-secondary">
        {index}.{' '}
        <span className="text-muted-foreground">{`// ${title.toLowerCase()}`}</span>
      </span>
      <h2 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-primary via-secondary to-accent" />
      {subtitle ? (
        <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  )
}
