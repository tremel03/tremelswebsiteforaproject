import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-5 md:px-8', className)}>{children}</div>
}

export function Eyebrow({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <p className={cn('text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground', className)}>
      {children}
    </p>
  )
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('rounded-3xl border bg-card p-6 md:p-8', className)}>{children}</div>
}

export function LogoMark({ size = 'md' }: { size?: 'md' | 'sm' }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground',
        size === 'md' ? 'size-9 text-sm' : 'size-8 text-xs',
      )}
    >
      TS
    </span>
  )
}

type ActionLinkProps = {
  href: string
  children: React.ReactNode
  variant?: 'solid' | 'outline'
  className?: string
}

export function ActionLink({ href, children, variant = 'outline', className }: ActionLinkProps) {
  const external = href.startsWith('http') || href.startsWith('mailto:')
  const classes = cn(
    'group flex items-center justify-between gap-4 rounded-xl border px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors',
    variant === 'solid'
      ? 'border-primary bg-primary text-primary-foreground hover:bg-primary/85'
      : 'bg-card text-foreground hover:border-foreground/40',
    className,
  )
  const content = (
    <>
      <span>{children}</span>
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
        {'→'}
      </span>
    </>
  )
  if (external) {
    return (
      <a href={href} className={classes} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  )
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <section className="pt-10 md:pt-14">
      <Container>
        <Card className="flex flex-col gap-6 md:p-12">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-serif text-5xl font-bold leading-none tracking-tight text-balance md:text-7xl">{title}</h1>
          {description && (
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">
              {description}
            </p>
          )}
          {children}
        </Card>
      </Container>
    </section>
  )
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex flex-col gap-2">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-serif text-3xl font-semibold text-balance md:text-4xl">{title}</h2>
    </div>
  )
}
