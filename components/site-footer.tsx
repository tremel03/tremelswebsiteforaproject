import Link from 'next/link'
import { contact, navLinks } from '@/lib/site'
import { Container, Eyebrow, LogoMark } from '@/components/site-ui'

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t bg-secondary/60">
      <Container className="flex flex-col gap-12 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <LogoMark />
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-semibold">Tremel States-Jones</span>
                <span className="text-[10px] tracking-[0.2em] text-muted-foreground">TREMELSTATESJONES.COM</span>
              </span>
            </div>
            <p className="font-serif text-xl font-semibold">{'“Change your view...”'}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Official Hub of Tremel States-Jones · TremelStatesJones.com
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <Eyebrow>Navigate</Eyebrow>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <Eyebrow>Contact</Eyebrow>
            <p className="text-sm text-muted-foreground">
              {'General: '}
              <a href={`mailto:${contact.general}`} className="text-foreground underline underline-offset-4">
                {contact.general}
              </a>
            </p>
            <p className="text-sm text-muted-foreground">
              {'MindPriority: '}
              <a href={`mailto:${contact.mindpriority}`} className="text-foreground underline underline-offset-4">
                {contact.mindpriority}
              </a>
            </p>
            <div className="flex flex-wrap gap-2">
              <Link href="/mindpriority" className="rounded-full border bg-card px-4 py-1.5 text-sm hover:border-foreground/40">
                @mindpriority
              </Link>
              <Link href="/mel2faast" className="rounded-full border bg-card px-4 py-1.5 text-sm hover:border-foreground/40">
                @mel2faast
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p className="flex flex-wrap gap-3">
            <span>#MindPriority</span>
            <span>#ChangeYourView</span>
            <span>#TremelStatesJones</span>
          </p>
          <p>{`© ${new Date().getFullYear()} Tremel States-Jones. All rights reserved.`}</p>
        </div>
      </Container>
    </footer>
  )
}
