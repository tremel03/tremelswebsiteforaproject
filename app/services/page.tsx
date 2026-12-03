import type { Metadata } from 'next'
import { Card, Container, Eyebrow, PageHero } from '@/components/site-ui'
import { InquiryForm } from '@/components/inquiry-form'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Creative production, social growth, mindset & training guidance, and brand partnerships with Tremel States-Jones.',
}

const services = [
  {
    tag: '01 / Production',
    title: 'Creative Production & Video Editing',
    body: 'Short-form reels, carousels, visual design, and editing built for reach and engagement.',
    cta: 'Inquire About Editing',
  },
  {
    tag: '02 / Growth',
    title: 'Social Media Growth & Account Building',
    body: 'Content structure, formatting strategy, and organic reach workflows across short-form platforms.',
    cta: 'Inquire About Growth',
  },
  {
    tag: '03 / MindPriority',
    title: 'Mindset, Wellness & Training Guidance',
    body: 'One-on-one conversation and guidance around discipline, perspective, and kinesiology-informed training.',
    cta: 'Apply for a Call',
  },
  {
    tag: '04 / Partnerships',
    title: 'Brand Sponsorships & Collaborations',
    body: 'Sponsored reels, carousels, UGC, and brand collaborations with 16+ partner experience.',
    cta: 'Request Partnership',
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Collaborate & Grow"
        title="Services & Coaching"
        description="Choose a service option below, or use direct booking to start a conversation."
      />

      <section className="pt-10">
        <Container className="grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <Card key={s.title} className="flex flex-col gap-3 md:p-6">
              <Eyebrow>{s.tag}</Eyebrow>
              <h2 className="font-serif text-2xl font-semibold">{s.title}</h2>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              <a
                href={`?service=${encodeURIComponent(s.title)}#inquiry`}
                className="flex items-center justify-between border-t pt-4 text-xs font-semibold uppercase tracking-[0.15em] hover:underline"
              >
                {s.cta} <span aria-hidden="true">{'→'}</span>
              </a>
            </Card>
          ))}
        </Container>
      </section>

      <section id="inquiry" className="scroll-mt-24 pt-20">
        <Container>
          <Card className="grid gap-10 md:p-12 lg:grid-cols-[1fr_1.4fr]">
            <div className="flex flex-col gap-3">
              <Eyebrow>Direct Booking</Eyebrow>
              <h2 className="font-serif text-4xl font-semibold">Start a Conversation</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Share a few details and your inquiry will open in your email app, addressed directly to Tremel.
              </p>
            </div>
            <InquiryForm serviceOptions={services.map((s) => s.title)} />
          </Card>
        </Container>
      </section>
    </>
  )
}
