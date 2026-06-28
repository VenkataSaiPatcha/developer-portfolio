'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa'
import { SOCIALS } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

const AUTO_REPLY_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_AUTO_REPLY_TEMPLATE_ID

type Status = 'idle' | 'sending' | 'success' | 'error'

const CONTACT_ITEMS = [
  { icon: MapPin, label: 'Location', value: SOCIALS.location, href: undefined },
  { icon: Phone, label: 'Phone', value: SOCIALS.phone, href: `tel:${SOCIALS.phone}` },
  { icon: Mail, label: 'Email', value: SOCIALS.email,
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${SOCIALS.email}`,
   },
]

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!formRef.current) return

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus('error')
      setMessage(
        'Email service is not configured yet. Please reach out directly via email.',
      )
      return
    }

    try {
      setStatus('sending')
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      })
        const formData = new FormData(formRef.current)
await emailjs.send(
  SERVICE_ID!,
  AUTO_REPLY_TEMPLATE_ID!,
  {
    name: formData.get('name'),
    email: formData.get('email'),
  },
  {
    publicKey: PUBLIC_KEY!,
  }
)

      
      setStatus('success')
      setMessage('Thanks! Your message has been sent successfully.')
      formRef.current.reset()
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again or email me directly.')
    }
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="pointer-events-none absolute right-1/4 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          title="Get In Touch"
          subtitle="Have an opportunity or just want to say hello? Let's talk."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              {CONTACT_ITEMS.map((item) => {
                const Inner = (
                  <div className="glass flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-1 hover:border-secondary/40">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-primary-foreground">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="truncate text-foreground">{item.value}</p>
                    </div>
                  </div>
                )
                return item.href ? (
                  <a key={item.label} href={item.href} className="block"  target="_blank"   rel="noopener noreferrer">
                    {Inner}
                  </a>
                ) : (
                  <div key={item.label}>{Inner}</div>
                )
              })}

              <div className="glass mt-auto flex items-center gap-4 rounded-2xl p-5">
                <a
                  href={SOCIALS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border transition-colors hover:border-secondary hover:text-secondary"
                >
                  <FaLinkedinIn className="h-5 w-5" />
                </a>
                <a
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border transition-colors hover:border-secondary hover:text-secondary"
                >
                  <SiGithub className="h-5 w-5" />
                </a>
                <p className="text-sm text-muted-foreground">
                  Connect with me on social platforms
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.15} className="lg:col-span-3">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" placeholder="Your name" />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                />
              </div>
              <div className="mt-5">
                <Field
                  label="Subject"
                  name="subject"
                  placeholder="What's this about?"
                />
              </div>
              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-muted-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about it..."
                  className="w-full resize-none rounded-lg border border-input bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-secondary focus:ring-1 focus:ring-secondary"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-6 py-3 font-medium text-primary-foreground transition-all hover:glow-primary disabled:opacity-60 sm:w-auto"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Send Message
                  </>
                )}
              </motion.button>

              {status === 'success' || status === 'error' ? (
                <p
                  className={`mt-4 flex items-center gap-2 text-sm ${
                    status === 'success' ? 'text-accent' : 'text-destructive'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <AlertCircle className="h-4 w-4" />
                  )}
                  {message}
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-lg border border-input bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-secondary focus:ring-1 focus:ring-secondary"
      />
    </div>
  )
}
