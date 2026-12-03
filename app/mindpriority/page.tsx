import type { Metadata } from 'next'
import { contact } from '@/lib/site'
import { ActionLink, Card, Container, Eyebrow, PageHero, SectionHeading } from '@/components/site-ui'

export const metadata: Metadata = {
  title: 'MindPriority',
  description: 'An audience-first athleisure and wellness ecosystem built around shifting perspective, discipline, and intentional living.',
}

const mottos = [
  { label: 'Primary Motto', quote: 'Change your view...' },
  { label: 'Mindset', quote: 'Be bigger than the world around you' },
  { label: 'Perspective', quote: 'See the world from another perspective' },
]

const ecosystem = [
  {
    eyebrow: 'Audience-First Ecosystem',
    title: 'Athleisure & Storefront (Coming Soon)',
    body: 'Audience-first athleisure and wellness ecosystem with MindPriority Storefront coming soon.',
  },
  {
    eyebrow: 'Education & Publications',
    title: 'Wellness Education, E-Book & Book',
    body: 'E-book ready now; wellness education and upcoming book coming soon.',
  },
  {
    eyebrow: 'Community & Channels',
    title: 'Live Community Events & Pages',
    body: 'Live community events coming soon alongside @mindpriority, @priioritty, and @priorityvault.',
  },
]

export default function MindPriorityPage() {
  return (
    <>
      <PageHero
        eyebrow="Official Brand Hub · @MindPriority"
        title="MindPriority"
        description="An audience-first athleisure and wellness ecosystem built around shifting perspective, discipline, and intentional living."
      >
        <p className="text-sm font-medium text-muted-foreground">
          1.2M+ Average Monthly Views · @priioritty · @priorityvault
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <ActionLink
            href={`mailto:${contact.mindpriority}?subject=${encodeURIComponent('Notify me: MindPriority Storefront')}`}
            variant="solid"
          >
            Storefront Coming Soon · Notify Me
          </ActionLink>
          <ActionLink href="https://www.instagram.com/mindpriority/">Instagram (@mindpriority)</ActionLink>
          <ActionLink href="https://www.tiktok.com/@p.riioritty">TikTok (@p.riioritty)</ActionLink>
        </div>
      </PageHero>

      <section className="pt-10">
        <Container>
          <ul className="grid gap-4 md:grid-cols-3">
            {mottos.map((m) => (
              <li key={m.label} className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
                <Eyebrow>{m.label}</Eyebrow>
                <p className="font-serif text-2xl font-semibold leading-snug text-balance">{`“${m.quote}”`}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pt-20">
        <Container className="flex flex-col gap-8">
          <SectionHeading eyebrow="Selected Visuals & Edits" title="Featured Work & Campaigns" />
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="flex flex-col gap-4 bg-primary text-primary-foreground md:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
                3.7M Views · 260,823 Likes
              </p>
              <h3 className="font-serif text-2xl font-semibold">Cinematic Carousels and Reels</h3>
              <p className="flex-1 text-sm leading-relaxed text-primary-foreground/80">
                Top reel: 3.7M views with 260,823 likes. Top performing carousel: 490,453 views with 36,927 likes.
              </p>
              <a
                href="https://www.instagram.com/mindpriority/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border-t border-primary-foreground/20 pt-4 text-sm font-semibold hover:underline"
              >
                Watch on Instagram <span aria-hidden="true">{'→'}</span>
              </a>
            </Card>
            <Card className="flex flex-col gap-4 md:p-6">
              <Eyebrow>Editorial Note</Eyebrow>
              <h3 className="font-serif text-2xl font-semibold">The Tale of Two Series</h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                Showcases similarities and differences between two figures or paths in the same space who have navigated
                comparable milestones and standards.
              </p>
            </Card>
            <Card className="flex flex-col gap-4 md:p-6">
              <Eyebrow>E-Book</Eyebrow>
              <h3 className="font-serif text-2xl font-semibold">MindPriority E-Book</h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                MindPriority e-book ready for distribution, alongside coming-soon athleisure storefront, wellness
                education, live community events, and book.
              </p>
              <a
                href={`mailto:${contact.mindpriority}?subject=${encodeURIComponent('MindPriority E-Book Request')}`}
                className="flex items-center justify-between border-t pt-4 text-sm font-semibold hover:underline"
              >
                Request E-Book <span aria-hidden="true">{'→'}</span>
              </a>
            </Card>
          </div>
        </Container>
      </section>

      <section className="pt-20">
        <Container className="grid gap-4 md:grid-cols-3">
          {ecosystem.map((item) => (
            <div key={item.title} className="flex flex-col gap-3 border-t border-foreground/80 pt-6">
              <Eyebrow>{item.eyebrow}</Eyebrow>
              <h3 className="font-serif text-xl font-semibold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </Container>
      </section>
    </>
  )
}
