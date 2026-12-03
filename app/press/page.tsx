import type { Metadata } from 'next'
import { brandPartners, contact } from '@/lib/site'
import { ActionLink, Card, Container, Eyebrow, PageHero, SectionHeading } from '@/components/site-ui'
import { CopyEmailButton } from '@/components/copy-email-button'

export const metadata: Metadata = {
  title: 'Media & Press',
  description: 'Press kit and highlights — verified digital reach, brand collaborations, football milestones, and direct contact.',
}

const highlights = [
  {
    eyebrow: 'Digital Reach',
    value: '1.2M+ Avg. Monthly',
    body: '1.2M+ average monthly views for MindPriority; 3.7M peak reel views (260,823 likes); 36K total community followers; Mel2Faast top personal reel at 328K views, 30.4K likes.',
  },
  {
    eyebrow: 'Brand Collaborations',
    value: '16+ Partners',
    body: 'Collaborations across 16+ brands including CVS, Firefly Recovery, Venmo, Stand+, GoDaddy, Cash App, Acorns, Amazon Prime, and Audible.',
  },
  {
    eyebrow: 'Football Milestones',
    value: 'D1 → Pro',
    body: 'CFL Combine, Dream Bowl, and Former Division I Athlete transition with B.S. in Kinesiology and AI company background.',
  },
]

const kits = [
  { eyebrow: 'Brand Deck', title: 'MindPriority Media Kit', email: contact.mindpriority },
  { eyebrow: 'Creator Deck', title: 'Mel2Faast Media Kit', email: contact.general },
]

export default function PressPage() {
  return (
    <>
      <PageHero
        eyebrow="Press Kit & Highlights"
        title="Media & Press"
        description="Verified digital reach, brand collaborations, football milestones, and direct desk contact."
      />

      <section className="pt-10">
        <Container className="grid gap-4 md:grid-cols-3">
          {highlights.map((h) => (
            <Card key={h.eyebrow} className="flex flex-col gap-3 md:p-6">
              <Eyebrow>{h.eyebrow}</Eyebrow>
              <p className="text-3xl font-semibold tracking-tight">{h.value}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{h.body}</p>
            </Card>
          ))}
        </Container>
      </section>

      <section className="pt-10">
        <Container className="grid gap-4 md:grid-cols-2">
          {kits.map((k) => (
            <Card key={k.title} className="flex flex-col gap-4 md:p-6">
              <Eyebrow>{k.eyebrow}</Eyebrow>
              <h2 className="font-serif text-2xl font-semibold">{k.title}</h2>
              <ActionLink href={`mailto:${k.email}?subject=${encodeURIComponent(`${k.title} Request`)}`}>
                Email Me
              </ActionLink>
            </Card>
          ))}
        </Container>
      </section>

      <section className="pt-10">
        <Container>
          <Card className="flex flex-col gap-5 bg-primary text-primary-foreground md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
              Scouts, Agents & Brand Managers
            </p>
            <h2 className="font-serif text-4xl font-semibold text-balance">Direct Media & Representation Desk</h2>
            <p className="text-sm leading-relaxed text-primary-foreground/80">
              {`Direct desk contact: ${contact.general} · ${contact.mindpriority}`}
            </p>
            <div className="flex flex-wrap gap-3">
              <CopyEmailButton email={contact.general} />
              <a
                href="/services#inquiry"
                className="rounded-xl border border-primary-foreground/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-primary-foreground/10"
              >
                Open Inquiry Form
              </a>
            </div>
          </Card>
        </Container>
      </section>

      <section className="pt-20">
        <Container className="flex flex-col gap-8">
          <SectionHeading eyebrow="Brand Partners" title="16+ Collaborations" />
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border bg-border md:grid-cols-3">
            {brandPartners.map((b) => (
              <li key={b.name} className="flex flex-col gap-1 bg-card p-6">
                <span className="font-serif text-2xl font-semibold">{b.name}</span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {b.category}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
