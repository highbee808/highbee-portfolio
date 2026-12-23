import type { Metadata } from 'next'
import { Period, SectionHeader } from '@/components/ds/primitives'
import { RevealObserver } from '@/components/ds/interactive'
import { SiteHeader } from '@/components/ds/site-header'
import {
  About,
  CONTACT,
  CaseStudyFeature,
  Hero,
  OPEN_SOURCE,
  PACKAGES,
  PRODUCTS,
  ProcessSteps,
  ProjectCards,
  ProjectRow,
  ProofPoints,
  ServicesGrid,
  SiteFooter,
  StartProject,
} from '@/components/ds/patterns'
import { SITE_URL, jsonLd } from '@/lib/seo'

const TITLE = 'Highbee | Websites, web apps and mobile apps for founders'
const DESCRIPTION =
  'Highbee is a product studio in Lagos, led by Ibrahim Lawal. We design and build the website, the mobile app and the system behind them, from idea to App Store.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL },
  twitter: { title: TITLE, description: DESCRIPTION },
}

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Highbee',
    url: SITE_URL,
    description: DESCRIPTION,
    founder: { '@type': 'Person', name: 'Ibrahim Lawal', jobTitle: 'Founder', sameAs: [CONTACT.github, CONTACT.linkedin] },
    email: CONTACT.email,
    areaServed: 'Worldwide',
    address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Packages',
      itemListElement: PACKAGES.map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: p.name, description: p.summary },
      })),
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Highbee',
    url: SITE_URL,
    description: DESCRIPTION,
  },
]

export default function Home() {
  return (
    <div className="hb min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <RevealObserver />
      <SiteHeader />

      <main id="top">
        <Hero />

        <section id="why" className="scroll-mt-16 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="01"
              label="Why Highbee"
              title={
                <>
                  We build like it&apos;s ours
                  <Period />
                </>
              }
              lead="Because we've done it for ours. RentRight went from a name on paper to a registered company with an app on the App Store."
            />
            <div className="mt-16 md:mt-20">
              <ProofPoints />
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-16 pt-[var(--hb-section)]">
          <CaseStudyFeature index="02" />

          <div className="hb-container mt-20 md:mt-36">
            <ProjectCards projects={PRODUCTS} />
          </div>

          <div className="hb-container mt-20 md:mt-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="hb-label">Open source</p>
                <h3 className="hb-h1 mt-4">Free tools from the studio</h3>
              </div>
              <p className="hb-small max-w-[36ch]">Use them, read the code, or send a pull request.</p>
            </div>
            <div className="mt-10 border-t border-hb-line">
              {OPEN_SOURCE.map((project) => (
                <ProjectRow key={project.name} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-16 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="03"
              label="Services"
              title={
                <>
                  Start where you are
                  <Period />
                </>
              }
              lead="Four ways to work with us, from a first website to a product in both app stores. Each one is scoped with you on a discovery call, and the price comes after it."
            />
            <div className="mt-16 md:mt-20">
              <ServicesGrid />
            </div>
          </div>
        </section>

        <section id="process" className="scroll-mt-16 pt-[var(--hb-section)]">
          <div className="hb-container">
            <SectionHeader
              index="04"
              label="Process"
              title={
                <>
                  How a project runs
                  <Period />
                </>
              }
              lead="Five steps, with a release you can open on your own phone every week."
            />
            <div className="mt-16 md:mt-20">
              <ProcessSteps />
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-16 pt-[var(--hb-section)]">
          <About index="05" />
        </section>

        <section id="start" className="scroll-mt-16 pb-8 pt-[var(--hb-section)]">
          <StartProject index="06" />
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
