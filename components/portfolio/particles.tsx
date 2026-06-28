'use client'

import { useEffect, useRef } from 'react'

interface Dot {
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

export function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let dots: Dot[] = []
    const colors = ['#3b82f6', '#06b6d4', '#22c55e']

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const count = Math.min(70, Math.floor(window.innerWidth / 22))
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.8 + 0.6,
      }))
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      dots.forEach((d, i) => {
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1

        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = colors[i % colors.length]
        ctx.globalAlpha = 0.5
        ctx.fill()

        for (let j = i + 1; j < dots.length; j++) {
          const o = dots[j]
          const dist = Math.hypot(d.x - o.x, d.y - o.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(d.x, d.y)
            ctx.lineTo(o.x, o.y)
            ctx.strokeStyle = colors[i % colors.length]
            ctx.globalAlpha = (1 - dist / 120) * 0.12
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      })
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }

    resize()
    if (!reduce) {
      draw()
    } else {
      draw()
      cancelAnimationFrame(raf)
    }
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-60"
    />
  )
}
