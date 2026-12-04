import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import JsonLd from '@/components/JsonLd'
import { buildWebPageSchema, ORGANIZATION_ID } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Privacy Policy — VetGuard.io',
  description:
    'How VetGuard LLC collects, uses, stores, shares, and protects information when you use VetGuard.io.',
  alternates: {
    canonical: 'https://vetguard.io/privacy',
  },
}

const privacySchema = buildWebPageSchema({
  path: '/privacy',
  name: 'Privacy Policy — VetGuard.io',
  description:
    'How VetGuard LLC collects, uses, stores, shares, and protects information when you use VetGuard.io.',
  mainEntity: { '@id': ORGANIZATION_ID },
  breadcrumb: [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy' },
  ],
})

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={privacySchema} />
      <LegalPage
        filename="PRIVACY_POLICY.md"
        description="How we collect, use, store, share, and protect your information."
      />
    </>
  )
}
