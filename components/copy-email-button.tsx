'use client'

import { useState } from 'react'

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-xl bg-primary-foreground px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary transition-opacity hover:opacity-90"
    >
      <span aria-live="polite">{copied ? 'Copied!' : 'Copy Press Email'}</span>
    </button>
  )
}
