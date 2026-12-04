import HeroSection from '@/components/HeroSection'
import ProblemSection from '@/components/ProblemSection'
import HowItWorksSection from '@/components/HowItWorksSection'
import FeaturesSection from '@/components/FeaturesSection'
import PricingPreview from '@/components/PricingPreview'
import FAQSection from '@/components/FAQSection'
import CTASection from '@/components/CTASection'
import JsonLd from '@/components/JsonLd'
import {
  buildFaqSchema,
  buildWebPageSchema,
  ORGANIZATION_ID,
  SOFTWARE_ID,
  softwareApplicationSchema,
} from '@/lib/structured-data'

const webPageSchema = buildWebPageSchema({
  path: '/',
  name: 'VetGuard.io — AI Billing Audit for Vet Clinics',
  description:
    'Recover $2–5K/month in missed charges. VetGuard.io reads your SOAP notes and flags everything not billed. 2-week free trial.',
  mainEntity: { '@id': SOFTWARE_ID },
})

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'VetGuard.io — AI Billing Audit for Vet Clinics',
  description:
    'AI billing audit software for veterinary clinics. VetGuard reads clinical SOAP notes and automatically detects unbilled services and procedures to help clinics recover $2–5K/month.',
  url: 'https://vetguard.io/',
  brand: {
    '@type': 'Brand',
    name: 'VetGuard.io',
  },
  manufacturer: {
    '@id': ORGANIZATION_ID,
  },
  offers: softwareApplicationSchema.offers,
}

const faqSchema = buildFaqSchema([
  {
    question: 'What is VetGuard.io and why does it matter?',
    answer:
      'VetGuard.io is an AI-powered billing audit platform for veterinary clinics. Vet clinics lose an estimated 10–15% of revenue from unbilled services and procedures. VetGuard.io reads your clinical SOAP notes, understands vet-specific terminology and abbreviations, and automatically flags missing line items on patient invoices.',
  },
  {
    question: 'How does VetGuard.io audit veterinary records?',
    answer:
      'VetGuard.io works in three simple steps: 1) Auto-pull or paste SOAP notes and invoice line items from your PIMS, 2) AI audits the notes against charged items with confidence scoring (high, medium, low), and 3) Staff reviews flagged charges and adds them to client invoices in under 60 seconds.',
  },
  {
    question: 'Which Practice Management Information Systems (PIMS) does VetGuard.io integrate with?',
    answer:
      'VetGuard.io features direct integrations with ezyVet and IDEXX Cornerstone, along with manual paste support that works with any veterinary practice management software.',
  },
  {
    question: 'How much does VetGuard.io cost?',
    answer:
      'VetGuard.io offers a 2-week free trial with full functionality and no credit card required. Paid plans start at $200/month for Starter (1–3 clinics, ~2,000 audits/month) and $500/month for Professional (3–10 clinics, ~5,000 audits/month).',
  },
])

export default function Home() {
  return (
    <>
      <JsonLd data={webPageSchema} />
      <JsonLd data={productSchema} />
      <JsonLd data={faqSchema} />
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <FeaturesSection />
      <PricingPreview />
      <FAQSection />
      <CTASection />
    </>
  )
}

