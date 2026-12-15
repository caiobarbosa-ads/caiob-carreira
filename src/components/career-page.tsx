import type { Metadata } from 'next'
import { content, type Lang } from '@/lib/content'
import { EMAIL, GITHUB_URL, LINKEDIN_URL, SERVICES_URL, SOURCE_URL, SITE_URL } from '@/lib/site'
import { FalconSeal } from './falcon'

// Metadados de cada idioma; a imagem de compartilhamento vem do opengraph-image da pasta.
export function careerMetadata(lang: Lang): Metadata {
  const c = content[lang]
  return {
    metadataBase: new URL(SITE_URL),
    title: c.title,
    description: c.description,
    alternates: { canonical: c.path, languages: { 'pt-BR': '/', en: '/en', 'x-default': '/' } },
    openGraph: {
      type: 'profile',
      locale: c.ogLocale,
      url: `${SITE_URL}${c.path === '/' ? '' : c.path}`,
      siteName: 'Caio Barbosa',
      title: c.title,
      description: c.description,
    },
    twitter: { card: 'summary_large_image', title: c.title, description: c.description },
    robots: { index: true, follow: true },
  }
}

const icon = 'size-[1.1em] shrink-0'

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 16 16" className={icon} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Download() {
  return (
    <svg viewBox="0 0 16 16" className={icon} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Mail() {
  return (
    <svg viewBox="0 0 16 16" className={icon} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="2" y="3.5" width="12" height="9" rx="2" />
      <path d="m2.5 4.5 5.5 4 5.5-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function External({ href, children, className }: { href: string; children: React.ReactNode; className: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <ArrowUpRight />
    </a>
  )
}

function LangSwitch({ lang }: { lang: Lang }) {
  const c = content[lang]
  return (
    <nav aria-label={c.switchLabel} className="flex rounded-full bg-ink p-1 t-small">
      {(['pt', 'en'] as const).map((l) => (
        <a
          key={l}
          href={content[l].path}
          hrefLang={content[l].htmlLang}
          lang={content[l].htmlLang}
          aria-current={l === lang ? 'page' : undefined}
          className={`flex min-h-9 min-w-11 items-center justify-center rounded-full px-3 transition-colors ${
            l === lang ? 'bg-paper text-void' : 'text-ash hover:text-white'
          }`}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </nav>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="t-h2 reveal">{children}</h2>
}

export function CareerPage({ lang }: { lang: Lang }) {
  const c = content[lang]
  const sections = [
    ['experience', c.nav.experience],
    ['projects', c.nav.projects],
    ['skills', c.nav.skills],
    ['education', c.nav.education],
    ['contact', c.nav.contact],
  ] as const

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Caio Barbosa',
    jobTitle: c.hero.role,
    url: `${SITE_URL}${c.path === '/' ? '' : c.path}`,
    email: `mailto:${EMAIL}`,
    image: `${SITE_URL}/apple-icon`,
    address: { '@type': 'PostalAddress', addressLocality: 'Goiânia', addressRegion: 'GO', addressCountry: 'BR' },
    sameAs: [LINKEDIN_URL, GITHUB_URL],
    knowsAbout: c.skills.groups.flatMap(([, items]) => items),
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-void/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5 py-2" aria-label="Caio Barbosa">
            <FalconSeal className="h-6 w-auto text-paper" />
            <span className="t-body font-semibold tracking-[-0.03em] text-paper">Caio Barbosa</span>
          </a>
          <nav aria-label={lang === 'pt' ? 'Seções' : 'Sections'} className="t-small hidden items-center gap-8 font-normal text-ash lg:flex">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="transition-colors hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <LangSwitch lang={lang} />
        </div>
      </header>

      <main id="top">
        {/* Abertura: quem é, o que faz e os quatro caminhos que um recrutador procura */}
        <section className="relative overflow-hidden px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,#2a2c30_0%,#0b0b0c_38%,#000_70%)]"
          />
          <div className="relative mx-auto grid max-w-[1180px] items-center gap-16 lg:grid-cols-[1fr_auto]">
            <div className="rise">
              <p className="t-small text-ash">{c.hero.place}</p>
              <h1 className="t-display mt-4">Caio Barbosa</h1>
              <p className="t-h3 mt-3 text-mist">{c.hero.role}</p>
              <p className="t-lead mt-3 text-ash">{c.hero.focus}</p>
              <p className="t-body mt-8 max-w-[60ch] text-mist">{c.hero.summary}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={c.hero.resumeFile} download className="pill pill-light">
                  <Download />
                  {c.hero.resume}
                </a>
                <External href={LINKEDIN_URL} className="pill pill-dark">
                  LinkedIn
                </External>
                <External href={GITHUB_URL} className="pill pill-dark">
                  GitHub
                </External>
                <a href={`mailto:${EMAIL}`} className="pill pill-dark">
                  <Mail />
                  E-mail
                </a>
              </div>
            </div>
            <FalconSeal className="hidden h-auto w-72 text-paper lg:block xl:w-80" />
          </div>
        </section>

        <section id="experience" className="border-t border-white/[0.08] px-5 py-24 sm:px-8 sm:py-32">
          <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[1fr_2fr]">
            <div>
              <div className="lg:sticky lg:top-28">
                <SectionTitle>{c.experience.title}</SectionTitle>
              </div>
            </div>
            <div>
              <ol className="space-y-16">
                {c.experience.jobs.map((job) => (
                  <li key={job.role} className="reveal">
                    <h3 className="t-h3">{job.role}</h3>
                    <p className="t-lead mt-2 text-mist">{job.company}</p>
                    <p className="t-small mt-2 font-normal text-ash">
                      {job.period} · {job.place}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {job.points.map((point) => (
                        <li key={point} className="t-body flex gap-3 text-mist">
                          <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-ash" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
              <p className="t-body reveal mt-16 border-t border-white/[0.08] pt-8 text-ash">
                {c.experience.earlier}{' '}
                <a href={c.hero.resumeFile} download className="more text-paper">
                  {c.hero.resume}
                  <Download />
                </a>
              </p>
            </div>
          </div>
        </section>

        <section id="projects" className="bg-carbon px-5 py-24 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1180px]">
            <SectionTitle>{c.projects.title}</SectionTitle>
            <p className="t-lead reveal mt-5 max-w-2xl text-ash">{c.projects.intro}</p>
            <ul className="mt-14 grid gap-5 md:grid-cols-3">
              {c.projects.items.map((p) => (
                <li key={p.name} className="reveal flex flex-col rounded-3xl bg-onyx p-8">
                  <h3 className="t-h4">{p.name}</h3>
                  <p className="t-body mt-4 text-mist">{p.text}</p>
                  <div className="mt-auto pt-8">
                    <External href={p.repo} className="more text-paper">
                      {c.projects.open}
                    </External>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" className="px-5 py-24 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1180px]">
            <SectionTitle>{c.skills.title}</SectionTitle>
            <dl className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {c.skills.groups.map(([group, items]) => (
                <div key={group} className="reveal border-t border-white/[0.12] pt-6">
                  <dt className="t-h4">{group}</dt>
                  <dd className="mt-4 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span key={item} className="t-small rounded-full bg-ink px-3 py-1.5 font-normal text-mist">
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="education" className="bg-carbon px-5 py-24 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1180px]">
            <SectionTitle>{c.education.title}</SectionTitle>
            <div className="mt-14 grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
              <div className="reveal border-t border-white/[0.12] pt-6">
                <h3 className="t-h4">{c.education.degree}</h3>
                <p className="t-body mt-2 text-ash">{c.education.school}</p>
              </div>
              <div className="reveal border-t border-white/[0.12] pt-6">
                <p className="t-small text-ash">{c.education.certTitle}</p>
                <h3 className="t-h4 mt-2">{c.education.cert}</h3>
                <p className="t-body mt-2 text-ash">{c.education.certSchool}</p>
              </div>
              <div className="reveal border-t border-white/[0.12] pt-6">
                <p className="t-small text-ash">{c.education.langTitle}</p>
                <ul className="mt-2 space-y-1">
                  {c.education.langs.map((l) => (
                    <li key={l} className="t-body text-mist">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="px-5 py-28 text-center sm:px-8 sm:py-40">
          <div className="mx-auto max-w-2xl">
            <FalconSeal className="reveal mx-auto h-12 w-auto text-paper" />
            <h2 className="t-h2 reveal mt-10">{c.contact.title}</h2>
            <p className="t-lead reveal mt-5 text-ash">{c.contact.text}</p>
            <a href={`mailto:${EMAIL}`} className="t-h3 reveal mt-10 inline-block break-all hover:underline hover:underline-offset-[0.15em]">
              {EMAIL}
            </a>
            <div className="reveal mt-10 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${EMAIL}`} className="pill pill-light">
                <Mail />
                {c.contact.email}
              </a>
              <External href={LINKEDIN_URL} className="pill pill-dark">
                LinkedIn
              </External>
            </div>
          </div>
        </section>
      </main>

      <footer className="t-small border-t border-white/[0.08] px-5 py-8 font-normal text-ash sm:px-8">
        <div className="mx-auto flex max-w-[1180px] flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} Caio Barbosa · caiob.com.br</p>
          <div className="flex flex-col items-center gap-x-6 sm:flex-row">
            <a href={SOURCE_URL} className="inline-flex items-center gap-1 py-2 transition-colors hover:text-white">
              {c.footer.source}
              <ArrowUpRight />
            </a>
            <a href={SERVICES_URL} className="inline-flex items-center gap-1 py-2 transition-colors hover:text-white">
              servicos.caiob.com.br · {c.footer.services}
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
