'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaJava } from 'react-icons/fa'
import { SiSpringboot } from 'react-icons/si'
import { Database, Code2 } from 'lucide-react'

/**
 * ProfileImage
 * ------------
 * Drop your own professional photo into `public/profile.png`
 * (or change the `src` prop below) and it will appear here with a
 * glowing animated border and floating tech icons.
 */
interface ProfileImageProps {
  src?: string
  alt?: string
}

const FLOATING_ICONS = [
  {
    Icon: FaJava,
    label: 'Java',
    className: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2',
    color: 'text-secondary',
    delay: 0,
  },
  {
    Icon: SiSpringboot,
    label: 'Spring Boot',
    className: 'top-1/2 right-0 translate-x-1/2 -translate-y-1/2',
    color: 'text-accent',
    delay: 0.6,
  },
  {
    Icon: Database,
    label: 'Database',
    className: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
    color: 'text-primary',
    delay: 1.2,
  },
  {
    Icon: Code2,
    label: 'Code',
    className: 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2',
    color: 'text-secondary',
    delay: 1.8,
  },
]

export function ProfileImage({
  src = '/profile.png',
  alt = 'Portrait of Venkata Sai Patcha',
}: ProfileImageProps) {
  return (
    <div className="relative mx-auto h-72 w-72 sm:h-80 sm:w-80">
      {/* pulsing outer glow */}
      <motion.div
        animate={{ opacity: [0.4, 0.75, 0.4], scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-2 rounded-full bg-[conic-gradient(from_0deg,#3b82f6,#06b6d4,#22c55e,#3b82f6)] blur-2xl"
        aria-hidden="true"
      />

      {/* rotating gradient ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#3b82f6,#06b6d4,#22c55e,#3b82f6)] blur-[2px]"
        aria-hidden="true"
      />
      <div className="absolute inset-[3px] rounded-full bg-background" />

      {/* photo */}
      <div className="absolute inset-[7px] overflow-hidden rounded-full ring-1 ring-border">
        <Image
          src={src || '/placeholder.svg'}
          alt={alt}
          fill
          priority
          sizes="320px"
          className="object-cover"
        />
      </div>

      {/* floating tech icons */}
      {FLOATING_ICONS.map(({ Icon, label, className, color, delay }) => (
        <motion.div
          key={label}
          className={`group absolute ${className}`}
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay,
          }}
        >
          <div
            className={`glass flex h-12 w-12 items-center justify-center rounded-xl border border-border shadow-lg shadow-black/40 transition-transform group-hover:scale-110 ${color}`}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
            <span className="sr-only">{label}</span>
          </div>
          {/* tooltip */}
          <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-card px-2 py-1 font-mono text-xs text-foreground opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
            {label}
          </span>
        </motion.div>
      ))}
    </div>
  )
}
