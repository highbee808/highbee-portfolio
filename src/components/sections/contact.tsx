'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, Loader2, ExternalLink, Calendar, Mail } from 'lucide-react'
import { SectionHeader, FadeUp, LineReveal } from '@/components/ui/reveal'

const projectTypes = [
  { value: 'local-business-automation', label: 'Business Automation' },
  { value: 'website-social', label: 'Website + Social Media' },
  { value: 'ai-integration', label: 'AI Integration' },
  { value: 'full-stack', label: 'Full-Stack Development' },
  { value: 'mvp', label: 'MVP / Prototype' },
  { value: 'consulting', label: 'Consulting' },
  { value: 'other', label: 'Other' },
]

const budgetRanges = [
  { value: '300-700', label: '$300 - $700' },
  { value: '500-1000', label: '$500 - $1,000' },
  { value: '1000-5000', label: '$1,000 - $5,000' },
  { value: '5000-10000', label: '$5,000 - $10,000' },
  { value: '10000+', label: '$10,000+' },
]

const inputClass =
  'w-full px-0 py-3 bg-transparent border-0 border-b border-line text-ink placeholder:text-ink/30 focus:outline-none focus:border-brand transition-colors rounded-none'

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsSubmitted(true)
        setFormData({ name: '', email: '', projectType: '', budget: '', message: '' })
      }
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="relative py-20 md:py-32 overflow-hidden bg-canvas">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <SectionHeader index="06" label="Contact" className="mb-12 md:mb-20" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left — big statement + booking */}
          <div className="lg:col-span-6">
            <h2 className="display display-lg text-ink mb-8">
              <LineReveal>LET&apos;S BUILD</LineReveal>
              <LineReveal delay={0.1}>
                <span>
                  SOMETHING{' '}
                  <span className="serif-accent normal-case font-normal text-brand">great</span>
                </span>
              </LineReveal>
            </h2>

            <FadeUp delay={0.2} className="max-w-md mb-12">
              <p className="text-ink/55 leading-relaxed">
                Have a website, automation, or AI workflow in mind? Send the details or
                book a call — I usually respond within 24 hours.
              </p>
            </FadeUp>

            {/* Direct channels */}
            <FadeUp delay={0.3} className="flex flex-col gap-1">
              <a
                href="mailto:hello@highbee.dev"
                className="group flex items-center justify-between border-t border-line py-6 hover:bg-ink/[0.03] transition-colors px-2"
              >
                <span className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-brand" />
                  <span>
                    <span className="block font-display font-semibold text-ink text-lg group-hover:text-brand transition-colors">
                      hello@highbee.dev
                    </span>
                    <span className="block text-sm text-ink/45">Prefer email? Write me directly</span>
                  </span>
                </span>
                <ExternalLink className="w-4 h-4 text-ink/30 group-hover:text-brand transition-colors" />
              </a>

              <a
                href="https://cal.com/ibrahim-lawal-wj6g11/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-y border-line py-6 hover:bg-ink/[0.03] transition-colors px-2"
              >
                <span className="flex items-center gap-4">
                  <Calendar className="w-5 h-5 text-brand" />
                  <span>
                    <span className="block font-display font-semibold text-ink text-lg group-hover:text-brand transition-colors">
                      Book a 30-minute intro call
                    </span>
                    <span className="block text-sm text-ink/45">
                      Project goals · budget fit · next steps
                    </span>
                  </span>
                </span>
                <ExternalLink className="w-4 h-4 text-ink/30 group-hover:text-brand transition-colors" />
              </a>
            </FadeUp>
          </div>

          {/* Right — form */}
          <FadeUp delay={0.15} className="lg:col-span-6">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-16 border border-line rounded-3xl"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mb-5">
                  <CheckCircle className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className="display text-3xl text-ink mb-3">MESSAGE SENT</h3>
                <p className="text-ink/55 mb-8 max-w-xs">
                  Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-brand link-underline"
                >
                  Send another message →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="name" className="eyebrow text-ink/50 block mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="eyebrow text-ink/50 block mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="projectType" className="eyebrow text-ink/50 block mb-1">
                      Project type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className={`${inputClass} appearance-none cursor-pointer [&>option]:bg-elevated [&>option]:text-ink`}
                    >
                      <option value="" disabled>
                        Select a type
                      </option>
                      {projectTypes.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="eyebrow text-ink/50 block mb-1">
                      Budget
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      required
                      className={`${inputClass} appearance-none cursor-pointer [&>option]:bg-elevated [&>option]:text-ink`}
                    >
                      <option value="" disabled>
                        Select a range
                      </option>
                      {budgetRanges.map((b) => (
                        <option key={b.value} value={b.value}>
                          {b.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="eyebrow text-ink/50 block mb-1">
                    Tell me about your project
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className={`${inputClass} resize-none`}
                    placeholder="Describe your project, goals, and any specific requirements…"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileTap={{ scale: 0.98 }}
                  className="group w-full py-5 rounded-full bg-ink text-inverse font-medium flex items-center justify-center gap-2 hover:bg-brand hover:text-white transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      Send message
                    </>
                  )}
                </motion.button>

                <p className="text-center font-mono text-[11px] uppercase tracking-widest text-ink/35">
                  Usually responds within 24 hours
                </p>
              </form>
            )}
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
