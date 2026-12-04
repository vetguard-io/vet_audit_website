import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import JsonLd from '@/components/JsonLd'
import { buildWebPageSchema, ORGANIZATION_ID } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Terms of Service — VetGuard.io',
  description:
    'The terms that govern access to and use of the VetGuard.io platform, API, and related services.',
  alternates: {
    canonical: 'https://vetguard.io/terms',
  },
}

const termsSchema = buildWebPageSchema({
  path: '/terms',
  name: 'Terms of Service — VetGuard.io',
  description:
    'The terms that govern access to and use of the VetGuard.io platform, API, and related services.',
  mainEntity: { '@id': ORGANIZATION_ID },
  breadcrumb: [
    { name: 'Home', path: '/' },
    { name: 'Terms of Service', path: '/terms' },
  ],
})

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd data={termsSchema} />
      <LegalPage
        filename="TERMS_OF_SERVICE.md"
        description="The agreement that governs your access to and use of VetGuard.io."
      />
    </>
  )
}
