'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Masked line reveal — text slides up from behind a clip line.
 */
export function LineReveal({
  children,
  delay = 0,
  className = '',
  once = true,
}: {
  children: ReactNode
  delay?: number
  className?: string
  once?: boolean
}) {
  const reduce = useReducedMotion()
  // IMPORTANT: the in-view trigger must live on the OUTER wrapper. The inner
  // span starts fully clipped by overflow-hidden, so observing it directly
  // would never report it as visible (chicken-and-egg).
  return (
    <motion.span
      className={`block overflow-hidden ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.1 }}
    >
      <motion.span
        className="block will-change-transform"
        variants={
          reduce
            ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
            : { hidden: { y: '110%' }, visible: { y: 0 } }
        }
        transition={{ duration: 0.9, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </motion.span>
  )
}

/**
 * Word-by-word reveal for hero statements.
 */
export function WordReveal({
  text,
  delay = 0,
  stagger = 0.045,
  className = '',
  wordClassName = '',
}: {
  text: string
  delay?: number
  stagger?: number
  className?: string
  wordClassName?: string
}) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className={`inline-block will-change-transform ${wordClassName}`}
            initial={reduce ? { opacity: 0 } : { y: '110%', rotate: 4 }}
            animate={reduce ? { opacity: 1 } : { y: 0, rotate: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: delay + i * stagger }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  )
}

/**
 * Simple fade-up on scroll.
 */
export function FadeUp({
  children,
  delay = 0,
  y = 32,
  className = '',
  once = true,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  once?: boolean
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-8% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Editorial section header: index number, label, rule line.
 */
export function SectionHeader({
  index,
  label,
  className = '',
}: {
  index: string
  label: string
  className?: string
}) {
  return (
    <FadeUp className={`flex items-center gap-4 ${className}`}>
      <span className="font-mono text-xs text-brand">{index}</span>
      <span className="eyebrow text-ink/60">{label}</span>
      <span className="h-px flex-1 bg-line" />
    </FadeUp>
  )
}
