import type { Metadata } from 'next'
import Image from 'next/image'
import { Card, Container, Eyebrow, SectionHeading } from '@/components/site-ui'

export const metadata: Metadata = {
  title: 'Mel2Faast',
  description: 'Personal creator hub for Tremel States-Jones across training, lifestyle, and creative expression.',
}

const channels = ['Instagram', 'YouTube', 'TikTok', 'Twitter / X', 'MelArchive']

const pillars = [
  {
    tag: '01 / Performance',
    title: 'Training',
    body: 'Field sessions, speed and strength work, recovery routines, and athletic preparation.',
  },
  {
    tag: '02 / Documenting',
    title: 'Lifestyle',
    body: 'Everyday life, routine, and personal moments across Instagram, YouTube, TikTok, Twitter, and MelArchive.',
  },
  {
    tag: '03 / Expression',
    title: 'Creative',
    body: 'Editing, visual storytelling, and personal reels — led by 328K views and 30.4K likes on top personal reel.',
  },
]

export default function Mel2FaastPage() {
  return (
    <>
      <section className="pt-10 md:pt-14">
        <Container>
          <Card className="grid items-center gap-10 md:p-12 lg:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col gap-6">
              <Eyebrow>Personal Creator Hub · @Mel2Faast</Eyebrow>
              <h1 className="font-serif text-5xl font-bold uppercase leading-none tracking-tight md:text-7xl">Mel2Faast</h1>
              <p className="leading-relaxed text-muted-foreground text-pretty md:text-lg">
                Personal creator hub for Tremel States-Jones across training, lifestyle, and creative expression.
              </p>
              <p className="w-fit rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground">
                Top Reel: 328K Views · 30.4K Likes
              </p>
              <ul className="flex flex-wrap gap-2" aria-label="Channels">
                {channels.map((c) => (
                  <li key={c} className="rounded-full border bg-background px-4 py-1.5 text-sm">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <Image
              src="/hero-athlete.jpg"
              alt="Tremel States-Jones on the field in a Rhode Island jersey"
              width={2160}
              height={1440}
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </Card>
        </Container>
      </section>

      <section className="pt-20">
        <Container className="flex flex-col gap-8">
          <SectionHeading eyebrow="What I Share" title="Content Pillars" />
          <div className="grid gap-4 md:grid-cols-3">
            {pillars.map((p) => (
              <Card key={p.title} className="flex flex-col gap-3 md:p-6">
                <Eyebrow>{p.tag}</Eyebrow>
                <h3 className="font-serif text-2xl font-semibold">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
