import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/PageHero'
import Reveal from '@/components/Reveal'
import TechIcon from '@/components/TechIcon'
import CTASection from '@/sections/CTASection'
import { techGroups } from '@/data/technologies'

export default function Technologies() {
  return (
    <>
      <PageHero eyebrow="Technologies" title="The Right Technology for Every Solution."
        description="We choose tools to suit your goals, your budget and the systems you already run. These are the technologies we build with.">
        <ul className="flex flex-wrap gap-2" aria-label="Jump to a technology group">
          {techGroups.map((g) => <li key={g.id}><a href={`#${g.id}`} className="inline-block rounded-full border border-white/15 px-4 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent">{g.shortName}</a></li>)}
        </ul>
      </PageHero>

      <div className="bg-mist py-6 text-ink lg:py-12">
        <div className="container-x divide-y divide-ink/10">
          {techGroups.map(({ id, title, text, icon: Icon, service, items }) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`} className="py-12 lg:py-16">
              <Reveal className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
                <div>
                  <h2 id={`${id}-title`} className="flex items-center gap-3 text-2xl font-semibold sm:text-3xl"><Icon className="size-7 shrink-0 text-brand" aria-hidden="true" />{title}</h2>
                  <p className="mt-3 max-w-md text-muted-dark">{text}</p>
                  <Link to={{ pathname: '/services', hash: `#${service.id}` }} className="group mt-3 inline-flex items-center gap-2 py-1.5 font-display text-sm font-semibold text-brand-600 hover:underline">
                    {service.label}<ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
                <ul className="grid grid-cols-2 content-start gap-3 sm:grid-cols-3">
                  {items.map((t) => (
                    <li key={t.name} className="flex min-h-16 items-center gap-3 rounded-xl border border-ink/10 bg-white px-3 py-3 text-sm font-medium transition-colors hover:border-brand/50 sm:px-4 sm:text-base">
                      <TechIcon icon={t.icon} /><span className="min-w-0">{t.name}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>
          ))}
        </div>
      </div>
      <CTASection />
    </>
  )
}
