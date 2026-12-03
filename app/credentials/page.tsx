import type { Metadata } from 'next'
import { contact } from '@/lib/site'
import { ActionLink, Container, PageHero } from '@/components/site-ui'
import { CredentialTracks } from '@/components/credential-tracks'

export const metadata: Metadata = {
  title: 'Credentials',
  description: 'Verified background and resumes for Tremel States-Jones — creative & brand and kinesiology & athletics tracks.',
}

export default function CredentialsPage() {
  return (
    <>
      <PageHero eyebrow="Verified Background" title="Credentials & Resumes">
        <div className="grid gap-3 sm:max-w-xl sm:grid-cols-2">
          <ActionLink
            href={`mailto:${contact.general}?subject=${encodeURIComponent('Resume Request')}`}
            variant="solid"
          >
            Request PDF Resume
          </ActionLink>
          <ActionLink href={contact.linkedin}>LinkedIn Profile</ActionLink>
        </div>
      </PageHero>
      <section className="pt-10">
        <Container>
          <CredentialTracks />
        </Container>
      </section>
    </>
  )
}
