'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Card } from '@/components/site-ui'

const tracks = {
  creative: {
    tab: 'Track A: Creative & Brand',
    role: 'Founder · Creative & Brand Track',
    items: [
      {
        title: 'Founder — MindPriority',
        body: 'Founder driving 1.2M+ average monthly views, a 3.7M-view reel milestone, and an audience-first athleisure and wellness brand.',
      },
      {
        title: 'AI Company & Creative Skills',
        body: 'Experience working for an AI company alongside video editing, graphic design, photography, videography, and storytelling.',
      },
      {
        title: '16+ Brand Collaborations',
        body: 'Partnered and created work across 16+ brands including CVS, Firefly Recovery, Venmo, Stand+, GoDaddy, Cash App, Acorns, Amazon Prime, and Audible.',
      },
    ],
  },
  athletics: {
    tab: 'Track B: Kinesiology & Athletics',
    role: 'Professional Athlete · Kinesiology Track',
    items: [
      {
        title: 'B.S. in Kinesiology',
        body: 'Degree in Kinesiology grounding training, recovery, and performance guidance in movement science.',
      },
      {
        title: 'Former Division I Athlete',
        body: 'Division I football experience competing at a high level, with the discipline and preparation that comes with it.',
      },
      {
        title: 'CFL Combine & Dream Bowl',
        body: 'Pro football preparation including CFL Combine and Dream Bowl experience — bridging the transition from D1 to Pro.',
      },
    ],
  },
} as const

type TrackKey = keyof typeof tracks

export function CredentialTracks() {
  const [active, setActive] = useState<TrackKey>('creative')
  const track = tracks[active]

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Resume tracks" className="flex flex-wrap gap-2">
        {(Object.keys(tracks) as TrackKey[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={`tab-${key}`}
            aria-selected={active === key}
            aria-controls={`panel-${key}`}
            onClick={() => setActive(key)}
            className={cn(
              'rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors',
              active === key ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:border-foreground/40',
            )}
          >
            {tracks[key].tab}
          </button>
        ))}
      </div>

      <Card className="flex flex-col gap-8">
        <div id={`panel-${active}`} role="tabpanel" aria-labelledby={`tab-${active}`} className="flex flex-col gap-8">
          <div className="flex flex-col gap-1">
            <h2 className="font-serif text-3xl font-semibold">Tremel States-Jones</h2>
            <p className="text-sm text-muted-foreground">{track.role}</p>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {track.items.map((item) => (
              <li key={item.title} className="flex flex-col gap-2 border-t pt-5">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  )
}
