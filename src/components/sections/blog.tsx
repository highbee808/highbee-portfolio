'use client'

import Link from 'next/link'
import { ArrowUpRight, Clock } from 'lucide-react'
import { SectionHeader, FadeUp, LineReveal } from '@/components/ui/reveal'
import type { BlogPost } from '@/lib/blog-store'

interface BlogProps {
  posts: BlogPost[]
}

function formatDate(date: string) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    }).format(new Date(date))
  } catch {
    return date
  }
}

export function Blog({ posts }: BlogProps) {
  const list = posts.slice(0, 3)
  if (list.length === 0) return null

  return (
    <section id="blog" className="relative py-20 md:py-32 overflow-hidden bg-canvas">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <SectionHeader index="05" label="Journal" className="mb-12 md:mb-20" />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 md:mb-16">
          <h2 className="display display-lg text-ink">
            <LineReveal>LATEST</LineReveal>
            <LineReveal delay={0.1}>
              <span>
                <span className="serif-accent normal-case font-normal text-brand">writing</span>
              </span>
            </LineReveal>
          </h2>
          <FadeUp delay={0.2}>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-ink/60 hover:text-ink transition-colors link-underline"
            >
              All articles
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </FadeUp>
        </div>

        {/* Article rows */}
        <div className="border-t border-line">
          {list.map((post, i) => (
            <FadeUp key={post.slug} delay={i * 0.06}>
              <Link
                href={`/blog/${post.slug}`}
                className="group relative grid grid-cols-12 items-baseline gap-3 md:gap-6 py-7 md:py-9 border-b border-line px-1 md:px-4 hover:bg-ink/[0.03] transition-colors duration-300"
              >
                <span className="col-span-12 md:col-span-2 font-mono text-xs text-ink/40">
                  {formatDate(post.date)}
                </span>
                <h3 className="col-span-11 md:col-span-7 font-display font-semibold text-xl md:text-3xl tracking-tight text-ink group-hover:text-brand group-hover:translate-x-2 transition-all duration-300">
                  {post.title}
                </h3>
                <span className="hidden md:flex col-span-2 items-center gap-1.5 text-xs text-ink/40">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime || post.category}
                </span>
                <span className="col-span-1 flex justify-end">
                  <ArrowUpRight className="w-5 h-5 text-ink/30 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </span>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
