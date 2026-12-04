import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import JsonLd from '@/components/JsonLd'
import { buildWebPageSchema, ORGANIZATION_ID } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Security Policy — VetGuard.io',
  description:
    'Administrative, technical, and physical safeguards VetGuard uses to protect clinical and financial data.',
  alternates: {
    canonical: 'https://vetguard.io/security',
  },
}

const securitySchema = buildWebPageSchema({
  path: '/security',
  name: 'Security Policy — VetGuard.io',
  description:
    'Administrative, technical, and physical safeguards VetGuard uses to protect clinical and financial data.',
  mainEntity: { '@id': ORGANIZATION_ID },
  breadcrumb: [
    { name: 'Home', path: '/' },
    { name: 'Security Policy', path: '/security' },
  ],
})

export default function SecurityPolicyPage() {
  return (
    <>
      <JsonLd data={securitySchema} />
      <LegalPage
        filename="SECURITY_POLICY.md"
        description="The safeguards we use to protect your clinical and financial data."
      />
    </>
  )
}
