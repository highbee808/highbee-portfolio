import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Bot, Code2, MessageSquareText, Rocket, Workflow } from 'lucide-react'
import { servicePages } from '@/lib/service-pages'
import { jsonLd, SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'AI integration, local business automation, Claude AI integration, Next.js development, and MVP development services by Ibrahim Lawal at Highbee.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Highbee Services',
    description:
      'Practical AI integration, local business automation, Next.js development, and MVP development services for founders, small teams, and local businesses.',
    url: '/services',
    type: 'website',
  },
}

const icons = [Bot, Workflow, MessageSquareText, Code2, Rocket]

export default function ServicesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Highbee services',
    itemListElement: servicePages.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: service.title,
      url: `${SITE_URL}/services/${service.slug}`,
    })),
  }

  return (
    <main className="min-h-screen bg-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />

      <section className="relative overflow-hidden px-6 pb-20 pt-28">
        <div className="absolute inset-0 bg-canvas" />
        <div className="absolute left-[-10%] top-[-10%] h-[520px] w-[520px] rounded-full bg-red-600/[0.08] blur-[140px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[460px] w-[460px] rounded-full bg-zinc-500/[0.07] blur-[130px]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand">
              Services
            </p>
            <h1 className="display text-4xl md:text-6xl text-ink">
              Automation, websites, and AI for local businesses that need cleaner operations.
            </h1>
            <p className="mt-6 text-lg leading-8 text-ink/60">
              Pick the service that matches your current bottleneck: adding AI to an
              existing product, automating local business operations, building with
              Claude, hiring a Next.js developer, or launching a useful MVP.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
            {servicePages.map((service, index) => {
              const Icon = icons[index] || Code2

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group rounded-3xl border border-line p-6 md:p-8 transition-all duration-300 hover:border-brand/50 hover:bg-ink/[0.03]"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-line text-brand transition-colors group-hover:bg-brand group-hover:border-brand group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-ink group-hover:text-brand transition-colors">
                      {service.title}
                    </h2>
                    <ArrowRight className="mt-1 h-5 w-5 flex-shrink-0 text-brand transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className="mt-4 text-sm leading-7 text-ink/55">
                    {service.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 text-xs text-ink/45">
                    <span className="rounded-full border border-line px-3 py-1">
                      {service.price}
                    </span>
                    <span className="rounded-full border border-line px-3 py-1">
                      {service.timeline}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
