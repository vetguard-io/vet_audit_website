export const SITE_URL = 'https://vetguard.io'
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const EDITORIAL_TEAM_ID = `${SITE_URL}/#editorial-team`
export const SOFTWARE_ID = `${SITE_URL}/#software`

export const ORGANIZATION_SAME_AS = [
  'https://www.linkedin.com/company/vetguard-io/',
  'https://www.facebook.com/people/VetGuardio/61592419634363/',
]

export const organizationSchema = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'VetGuard.io',
  alternateName: ['VetGuard', 'VetGuard IO', 'VetGuard.io — AI Billing Audit for Vet Clinics'],
  legalName: 'VetGuard LLC',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/icon.png`,
    width: 192,
    height: 192,
  },
  description:
    'AI billing audit software for veterinary clinics. VetGuard analyzes clinical SOAP notes against invoice line items to detect unbilled services and recover missed revenue.',
  email: 'hello@vetguard.io',
  knowsAbout: [
    'Veterinary billing audits',
    'Veterinary revenue cycle management',
    'SOAP-to-invoice reconciliation',
    'Veterinary charge capture',
    'ezyVet integration',
    'IDEXX Cornerstone integration',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      email: 'hello@vetguard.io',
      contactType: 'customer support',
      availableLanguage: 'English',
    },
  ],
  sameAs: ORGANIZATION_SAME_AS,
}

export const editorialTeamSchema = {
  '@type': 'Organization',
  '@id': EDITORIAL_TEAM_ID,
  name: 'VetGuard.io Veterinary Billing Team',
  url: `${SITE_URL}/about`,
  parentOrganization: {
    '@id': ORGANIZATION_ID,
  },
  knowsAbout: [
    'Veterinary SOAP note documentation',
    'Veterinary PIMS billing workflows',
    'Veterinary revenue leakage analysis',
  ],
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: 'VetGuard.io',
  alternateName: ['VetGuard', 'VetGuard IO', 'vetguard.io'],
  publisher: {
    '@id': ORGANIZATION_ID,
  },
}

export const softwareApplicationSchema = {
  '@type': 'SoftwareApplication',
  '@id': SOFTWARE_ID,
  name: 'VetGuard.io — AI Billing Audit for Vet Clinics',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Veterinary Billing Audit Software',
  operatingSystem: 'Web',
  url: SITE_URL,
  publisher: {
    '@id': ORGANIZATION_ID,
  },
  provider: {
    '@id': ORGANIZATION_ID,
  },
  description:
    'AI-powered veterinary billing audit platform that compares clinical SOAP notes with invoice line items to flag potential missed charges for staff review.',
  featureList: [
    'SOAP note analysis with vet-specific abbreviations',
    'Confidence scoring (high, medium, low)',
    'ezyVet REST API and webhook integration',
    'IDEXX Cornerstone Hub 5-minute polling integration',
    'Universal manual paste support for any PIMS',
    'Multi-clinic support',
    'Encrypted data storage at rest and in transit',
  ],
  offers: [
    {
      '@type': 'Offer',
      name: 'Free Trial',
      price: '0',
      priceCurrency: 'USD',
      description: '2-week full functionality trial with no credit card required and a $500 missed-charge guarantee.',
    },
    {
      '@type': 'Offer',
      name: 'Starter Plan',
      price: '200',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '200',
        priceCurrency: 'USD',
        unitText: 'MONTH',
      },
      description: 'For 1–3 vet clinics, ~2,000 audits/month.',
    },
    {
      '@type': 'Offer',
      name: 'Professional Plan',
      price: '500',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '500',
        priceCurrency: 'USD',
        unitText: 'MONTH',
      },
      description: 'For 3–10 vet clinics, ~5,000 audits/month with API access.',
    },
  ],
}

export type BreadcrumbItem = {
  name: string
  path: string
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  }
}

export function buildWebPageSchema({
  path,
  name,
  description,
  type = 'WebPage',
  mainEntity,
  breadcrumb,
}: {
  path: string
  name: string
  description: string
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage'
  mainEntity?: Record<string, unknown>
  breadcrumb?: BreadcrumbItem[]
}) {
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-US',
    isPartOf: {
      '@id': WEBSITE_ID,
    },
    publisher: {
      '@id': ORGANIZATION_ID,
    },
    author: {
      '@id': EDITORIAL_TEAM_ID,
    },
    ...(mainEntity ? { mainEntity } : {}),
    ...(breadcrumb ? { breadcrumb: buildBreadcrumbSchema(breadcrumb) } : {}),
  }
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function buildBlogPostingSchema({
  slug,
  title,
  description,
  date,
  category,
  wordCount,
}: {
  slug: string
  title: string
  description: string
  date: string
  category: string
  wordCount: number
}) {
  const url = `${SITE_URL}/blog/${slug}`
  const parsedDate = new Date(date)
  const isoDate = Number.isNaN(parsedDate.getTime())
    ? '2026-01-01'
    : parsedDate.toISOString().split('T')[0]

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    url,
    headline: title,
    description,
    articleSection: category,
    wordCount,
    datePublished: isoDate,
    dateModified: isoDate,
    inLanguage: 'en-US',
    image: `${SITE_URL}/og-image.png`,
    author: {
      '@id': EDITORIAL_TEAM_ID,
    },
    publisher: {
      '@id': ORGANIZATION_ID,
    },
    isPartOf: {
      '@id': WEBSITE_ID,
    },
  }
}
