/**
 * JSON-LD schema builders.
 *
 * Google deprecated the `Attorney` type — we use `LegalService` (extends
 * `LocalBusiness`) as the primary business entity and `Person` for the
 * attorney bio. All schema emitted through these helpers is validated
 * against schema.org and Google Rich Results.
 */

import { SITE, ATTORNEY } from './site';

type JsonLd = Record<string, unknown>;

const ORG_ID = `${SITE.url}/#organization`;
const LEGAL_SERVICE_ID = `${SITE.url}/#legalservice`;
const WEBSITE_ID = `${SITE.url}/#website`;
const PERSON_ID = `${SITE.url}/about#john-behles`;

// ────────────────────────────────────────────────────────────────────────
// Site-wide entities
// ────────────────────────────────────────────────────────────────────────

export function organizationSchema(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE.url,
    logo: new URL('/logo.svg', SITE.url).toString(),
    sameAs: [SITE.social.linkedin].filter(Boolean),
  };
}

export function websiteSchema(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };
}

export function legalServiceSchema(): JsonLd {
  return {
    '@type': 'LegalService',
    '@id': LEGAL_SERVICE_ID,
    name: SITE.name,
    alternateName: SITE.legalName,
    url: SITE.url,
    description: SITE.description,
    image: new URL(SITE.ogImage, SITE.url).toString(),
    logo: new URL('/logo.svg', SITE.url).toString(),
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: '$$$',
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Place', name: 'Worldwide (via PCT and national-stage filings)' },
    ],
    serviceType: [
      'Medical device patent prosecution',
      'Freedom-to-operate opinions',
      'Non-infringement opinions',
      'Patent portfolio strategy',
      'Patent licensing',
      'Reexamination and appeals',
      'Accelerated patent examination',
      'Patent litigation support',
    ],
    founder: { '@id': PERSON_ID },
    employee: { '@id': PERSON_ID },
    knowsAbout: [
      'Medical device patent law',
      'USPTO practice and procedure',
      '35 U.S.C. § 101 subject-matter eligibility',
      'Freedom-to-operate analysis',
      '510(k) regulatory strategy and patents',
      'PCT international filings',
      'Surgical robotics intellectual property',
      'Implantable device patents',
    ],
    sameAs: [SITE.social.linkedin].filter(Boolean),
  };
}

// ────────────────────────────────────────────────────────────────────────
// Attorney (Person)
// ────────────────────────────────────────────────────────────────────────

export function personSchema(): JsonLd {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: `${ATTORNEY.name}, ${ATTORNEY.honorific}`,
    givenName: 'John',
    familyName: 'Behles',
    honorificSuffix: ATTORNEY.honorific,
    jobTitle: ATTORNEY.jobTitle,
    description: `${ATTORNEY.jobTitle} and mechanical engineer with ${ATTORNEY.yearsOfExperience}+ years prosecuting and defending intellectual property for medical device innovators.`,
    url: `${SITE.url}/about`,
    image: new URL(ATTORNEY.headshot, SITE.url).toString(),
    worksFor: { '@id': ORG_ID },
    alumniOf: ATTORNEY.education.map((ed) => ({
      '@type': 'CollegeOrUniversity',
      name: ed.institution,
    })),
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'license',
        name: 'USPTO Registered Patent Practitioner',
        recognizedBy: {
          '@type': 'GovernmentOrganization',
          name: 'United States Patent and Trademark Office',
        },
      },
      ...ATTORNEY.education.map((ed) => ({
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: ed.degree,
        recognizedBy: { '@type': 'CollegeOrUniversity', name: ed.institution },
      })),
    ],
    memberOf: ATTORNEY.affiliations.map((a) => ({
      '@type': 'Organization',
      name: a.organization,
      description: a.role,
    })),
    knowsAbout: [
      'Medical device patents',
      'Freedom-to-operate analysis',
      'Patent prosecution',
      'Patent reexamination and appeals',
      'Patent licensing',
      'Medical device regulatory strategy',
    ],
    sameAs: ATTORNEY.linkedin ? [ATTORNEY.linkedin] : undefined,
  };
}

// ────────────────────────────────────────────────────────────────────────
// Page-level builders
// ────────────────────────────────────────────────────────────────────────

export type BreadcrumbItem = { name: string; url: string };

export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(item.url, SITE.url).toString(),
    })),
  };
}

export type FaqItem = { question: string; answer: string };

export function faqPageSchema(items: FaqItem[]): JsonLd {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export type ArticleInput = {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  wordCount?: number;
};

export function articleSchema(input: ArticleInput): JsonLd {
  return {
    '@type': 'BlogPosting',
    '@id': `${SITE.url}/insights/${input.slug}#article`,
    headline: input.title,
    description: input.description,
    url: `${SITE.url}/insights/${input.slug}`,
    mainEntityOfPage: `${SITE.url}/insights/${input.slug}`,
    datePublished: input.datePublished,
    dateModified: input.dateModified || input.datePublished,
    image: new URL(input.image || SITE.ogImage, SITE.url).toString(),
    author: { '@id': PERSON_ID },
    publisher: { '@id': ORG_ID },
    wordCount: input.wordCount,
    inLanguage: 'en-US',
  };
}

export type ServiceInput = {
  name: string;
  description: string;
  slug: string;
};

export function serviceSchema(input: ServiceInput): JsonLd {
  return {
    '@type': 'Service',
    '@id': `${SITE.url}/services/${input.slug}#service`,
    name: input.name,
    description: input.description,
    url: `${SITE.url}/services/${input.slug}`,
    provider: { '@id': LEGAL_SERVICE_ID },
    areaServed: { '@type': 'Country', name: 'United States' },
    serviceType: input.name,
  };
}

// ────────────────────────────────────────────────────────────────────────
// Graph wrapper — the only thing pages actually emit
// ────────────────────────────────────────────────────────────────────────

export function buildGraph(extra: JsonLd[] = []): string {
  const graph: JsonLd[] = [
    organizationSchema(),
    websiteSchema(),
    legalServiceSchema(),
    ...extra,
  ];
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
    null,
    0,
  );
}
