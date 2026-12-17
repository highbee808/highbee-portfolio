'use client'

import { useEffect, useRef } from 'react'

/**
 * FlowField — a dependency-free generative canvas.
 *
 * Particles drift along a slowly-evolving flow field and leave fading
 * trails (silk/threads look). The cursor pushes the field outward, so the
 * threads bend around the pointer. Theme-aware (reads --primary / --fg),
 * DPI-aware, pauses when off-screen or the tab is hidden, and disables
 * itself for users who prefer reduced motion.
 */
export function FlowField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    // Theme colors, refreshed when the theme attribute flips.
    const colors = { r: 255, g: 69, b: 58, trail: '10, 10, 11' }
    const readTheme = () => {
      const styles = getComputedStyle(document.documentElement)
      const isLight = document.documentElement.getAttribute('data-theme') === 'light'
      // brand → particle color
      const brand = styles.getPropertyValue('--primary').trim() || '#ff453a'
      const rgb = hexToRgb(brand)
      if (rgb) Object.assign(colors, rgb)
      // trail = background color, used to fade previous frames
      colors.trail = isLight ? '245, 243, 239' : '10, 10, 11'
    }

    type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number }
    let particles: Particle[] = []
    const COUNT = () => Math.min(170, Math.floor((width * height) / 9000))

    const pointer = { x: -9999, y: -9999, active: false }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      spawn()
    }

    const rand = (a: number, b: number) => a + Math.random() * (b - a)
    const makeParticle = (): Particle => ({
      x: rand(0, width),
      y: rand(0, height),
      vx: 0,
      vy: 0,
      life: 0,
      max: rand(120, 320),
    })
    const spawn = () => {
      particles = Array.from({ length: COUNT() }, makeParticle)
    }

    // Cheap, smooth pseudo-noise flow angle.
    const flowAngle = (x: number, y: number, t: number) => {
      const s = 0.0016
      return (
        Math.sin(x * s + t) * 1.6 +
        Math.cos(y * s - t * 0.8) * 1.6 +
        Math.sin((x + y) * s * 0.6 + t * 0.5) * 1.2
      )
    }

    let raf = 0
    let t = 0
    let running = true

    const step = () => {
      if (!running) return
      t += 0.0022

      // Fade previous frame to build trails.
      ctx.fillStyle = `rgba(${colors.trail}, 0.07)`
      ctx.fillRect(0, 0, width, height)

      ctx.lineCap = 'round'
      for (const p of particles) {
        const a = flowAngle(p.x, p.y, t)
        p.vx += Math.cos(a) * 0.09
        p.vy += Math.sin(a) * 0.09

        // Cursor pushes the field outward.
        if (pointer.active) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const d2 = dx * dx + dy * dy
          const R = 150
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1
            const force = (1 - d / R) * 1.5
            p.vx += (dx / d) * force
            p.vy += (dy / d) * force
          }
        }

        p.vx *= 0.92
        p.vy *= 0.92
        const px = p.x
        const py = p.y
        p.x += p.vx
        p.y += p.vy
        p.life++

        const speed = Math.min(Math.hypot(p.vx, p.vy), 3)
        const alpha = Math.min(0.5, 0.08 + speed * 0.16)
        ctx.strokeStyle = `rgba(${colors.r}, ${colors.g}, ${colors.b}, ${alpha})`
        ctx.lineWidth = 1.1
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()

        // Respawn when dead or off-canvas.
        if (
          p.life > p.max ||
          p.x < -20 || p.x > width + 20 ||
          p.y < -20 || p.y > height + 20
        ) {
          Object.assign(p, makeParticle())
        }
      }

      raf = requestAnimationFrame(step)
    }

    const start = () => {
      if (running) return
      running = true
      raf = requestAnimationFrame(step)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    // Pointer (in canvas-local coords).
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }
    const onLeave = () => {
      pointer.active = false
      pointer.x = -9999
      pointer.y = -9999
    }

    // Only animate while visible.
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 }
    )
    io.observe(canvas)

    const onVisibility = () => (document.hidden ? stop() : start())
    const themeObserver = new MutationObserver(readTheme)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    readTheme()
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerout', onLeave)
    document.addEventListener('visibilitychange', onVisibility)
    raf = requestAnimationFrame(step)

    return () => {
      stop()
      io.disconnect()
      themeObserver.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerout', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  )
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = hex.replace('#', '')
  const full = m.length === 3 ? m.split('').map((c) => c + c).join('') : m
  if (full.length !== 6) return null
  const n = parseInt(full, 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}
