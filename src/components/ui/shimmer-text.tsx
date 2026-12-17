'use client'

import { motion } from 'framer-motion'

interface ShimmerTextProps {
  children: React.ReactNode
  className?: string
  duration?: number
}

export function ShimmerText({
  children,
  className = '',
  duration = 3
}: ShimmerTextProps) {
  return (
    <motion.span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(90deg, var(--fg) 0%, color-mix(in oklab, var(--fg) 50%, transparent) 25%, var(--fg) 50%, color-mix(in oklab, var(--fg) 50%, transparent) 75%, var(--fg) 100%)',
        backgroundSize: '200% 100%',
      }}
      animate={{
        backgroundPosition: ['0% 0%', '-100% 0%'],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      {children}
    </motion.span>
  )
}
