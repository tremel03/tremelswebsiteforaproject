import Image from 'next/image'
import Link from 'next/link'
import { contact } from '@/lib/site'
import { ActionLink, Card, Container, Eyebrow, SectionHeading } from '@/components/site-ui'

const stats = [
  { value: '36K', label: 'Total Community Followers' },
  { value: '3.7M', label: 'Peak Reel Views · 260,823 Likes' },
  { value: '16+ Partners', label: 'Brand Collaborations' },
  { value: 'D1 → Pro', label: 'CFL · Dream Bowl · B.S. Kinesiology' },
]

const pillars = [
  {
    eyebrow: 'Lifestyle & Apparel',
    title: 'MindPriority',
    body: 'Audience-first athleisure, wellness, and perspective hub — 1.2M+ average monthly views across @mindpriority, @priioritty, and @priorityvault.',
    cta: 'Explore Brand & Store',
    href: '/mindpriority',
  },
  {
    eyebrow: 'Personal Creator Hub',
    title: '@Mel2Faast',
    body: 'Personal training, lifestyle, and creative hub — top personal reel at 328K views and 30.4K likes.',
    cta: 'Enter Personal Hub',
    href: '/mel2faast',
  },
  {
    eyebrow: 'Creative & Coaching',
    title: 'Services & Partnerships',
    body: 'Video editing, growth strategy, coaching inquiries, and brand sponsorships with direct booking and inquiry options.',
    cta: 'Book Services',
    href: '/services',
  },
]

export default function HomePage() {
  return (
    <>
      <section className="pt-10 md:pt-14">
        <Container>
          <Card className="grid items-center gap-10 md:p-12 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <Eyebrow>Official Digital Headquarters</Eyebrow>
              <h1 className="font-serif text-5xl font-bold uppercase leading-[0.95] tracking-tight text-balance md:text-7xl">
  Tremel States-Jones
  </h1>
  <p className="text-sm font-semibold uppercase tracking-[0.2em]">Now on GitHub</p>
  <p className="text-base leading-relaxed text-muted-foreground">
                Founder · B.S. Kinesiology Graduate · Professional Athlete · Former Division I Athlete
              </p>
              <p className="leading-relaxed text-pretty">
                Official hub for Tremel States-Jones — bridging D1 to Pro football preparation, CFL Combine & Dream Bowl
                experience, B.S. in Kinesiology, AI & digital media work, and MindPriority.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <ActionLink href="/mindpriority" variant="solid">
                  Shop MindPriority
                </ActionLink>
                <ActionLink href="/services">Work With Me</ActionLink>
                <ActionLink href="/credentials">View Credentials</ActionLink>
                <ActionLink href="/mel2faast">Watch Highlights</ActionLink>
              </div>
              <div className="flex items-center justify-between border-t pt-4 text-xs">
                <span className="text-muted-foreground">TremelStatesJones.com</span>
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="font-semibold hover:underline">
                  {'LinkedIn →'}
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/hero-athlete.jpg"
                alt="Tremel States-Jones in a Rhode Island number 23 jersey running onto the field"
                width={2160}
                height={1440}
                priority
                className="aspect-[4/5] w-full object-cover object-[60%_center] md:aspect-[6/7]"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-2xl bg-card/90 px-4 py-3 backdrop-blur">
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Official Hub
                  </span>
                  <span className="text-sm">Change your view...</span>
                </div>
                <span className="text-xs font-semibold tracking-wide text-muted-foreground">@MINDPRIORITY</span>
              </div>
            </div>
          </Card>
        </Container>
      </section>

      <section aria-label="Highlights" className="pt-10">
        <Container>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <li key={stat.value} className="flex flex-col gap-2 rounded-2xl border bg-card p-5 md:p-6">
                <span className="text-2xl font-semibold tracking-tight md:text-3xl">{stat.value}</span>
                <span className="text-xs leading-relaxed text-muted-foreground md:text-sm">{stat.label}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pt-20">
        <Container className="flex flex-col gap-8">
          <SectionHeading eyebrow="Explore the Ecosystem" title="Featured Pillars" />
          <div className="grid gap-4 md:grid-cols-3">
            {pillars.map((pillar) => (
              <Card key={pillar.title} className="flex flex-col gap-4 md:p-6">
                <Eyebrow>{pillar.eyebrow}</Eyebrow>
                <h3 className="font-serif text-2xl font-semibold">{pillar.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
                <Link
                  href={pillar.href}
                  className="flex items-center justify-between border-t pt-4 text-sm font-semibold hover:underline"
                >
                  {pillar.cta}
                  <span aria-hidden="true">{'→'}</span>
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
