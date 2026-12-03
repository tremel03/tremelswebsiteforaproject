'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import { contact } from '@/lib/site'

const fieldClass =
  'w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground'
const labelClass = 'text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground'

function Form({ serviceOptions }: { serviceOptions: string[] }) {
  const params = useSearchParams()
  const requested = params.get('service')
  const [service, setService] = useState(serviceOptions[0])

  useEffect(() => {
    if (requested && serviceOptions.includes(requested)) setService(requested)
  }, [requested, serviceOptions])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const details = String(data.get('details') ?? '').trim()
    const subject = `Inquiry: ${service} — ${name}`
    const body = `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${details}`
    window.location.href = `mailto:${contact.general}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="service" className={labelClass}>
          Service / Inquiry Type
        </label>
        <select id="service" value={service} onChange={(e) => setService(e.target.value)} className={fieldClass}>
          {[...serviceOptions, 'Other'].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClass}>
            Full Name
          </label>
          <input id="name" name="name" required autoComplete="name" className={fieldClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClass}>
            Email Address
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="details" className={labelClass}>
          Project Details or Goals
        </label>
        <textarea id="details" name="details" required rows={5} className={fieldClass} />
      </div>
      <button
        type="submit"
        className="rounded-xl bg-primary px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-primary/85"
      >
        Submit Inquiry
      </button>
    </form>
  )
}

export function InquiryForm({ serviceOptions }: { serviceOptions: string[] }) {
  return (
    <Suspense>
      <Form serviceOptions={serviceOptions} />
    </Suspense>
  )
}
