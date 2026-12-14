import { Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import ContactForm from '@/components/ContactForm'
import Reveal from '@/components/Reveal'
import SectionHeading from '@/components/SectionHeading'
import { siteConfig } from '@/config/siteConfig'
import { telHref } from '@/lib/contact'

interface ContactRow { icon: LucideIcon; label: string; items: Array<{ value: string; href?: string }> }

export default function ContactSection() {
  const { email, phones, address } = siteConfig.contact
  const rows: ContactRow[] = [
    { icon: Mail, label: 'Email', items: [{ value: email, href: `mailto:${email}` }] },
    { icon: Phone, label: 'Phone', items: phones.map((p) => ({ value: p, href: telHref(p) })) },
    { icon: MapPin, label: 'Address', items: address ? [{ value: address }] : [] },
  ].filter((row) => row.items.length > 0)

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y bg-mist text-ink">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <SectionHeading id="contact-title" align="left" tone="light" eyebrow="Contact Us" title="Let's Talk About Your Next Project."
            description="Whether you are looking for technology consulting, software development, AI solutions, or digital growth, we would love to hear from you." />
          <ul className="mt-10 space-y-5">
            {rows.map(({ icon: Icon, label, items }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-600"><Icon className="size-5" aria-hidden="true" /></span>
                <div className="min-w-0 pt-0.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-dark">{label}</p>
                  {items.map(({ value, href }) =>
                    href
                      ? <a key={value} href={href} className="block break-words py-0.5 font-medium hover:text-brand-600">{value}</a>
                      : <p key={value} className="font-medium">{value}</p>,
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}><ContactForm /></Reveal>
      </div>
    </section>
  )
}
