/**
 * Site-wide constants.
 *
 * TODO-USER-REVIEW: confirm all contact details, social links, and the
 * canonical Calendly URL before launch. Placeholders are marked inline.
 */

export const SITE = {
  name: 'MedicalPatents.com',
  legalName: 'Lexigent LLC',
  tagline: 'Medical device patents, prosecuted with engineering precision.',
  description:
    'Boutique medical device patent practice led by John Behles, Esq. — a registered U.S. patent attorney and mechanical engineer with 20+ years guiding medtech innovators from invention to issued claim.',
  url: 'https://www.medicalpatents.com',
  // TODO-USER-REVIEW: render a 1200x630 PNG OG image at /public/og-default.png
  // The SVG works as a placeholder but some OG scrapers prefer PNG/JPG.
  ogImage: '/og-default.svg',
  locale: 'en_US',
  // TODO-USER-REVIEW — confirm / replace
  phone: '+1-000-000-0000',
  phoneDisplay: '(000) 000-0000',
  email: 'hello@medicalpatents.com',
  address: {
    street: '',
    city: '',
    region: '',
    postalCode: '',
    country: 'US',
  },
  // TODO-USER-REVIEW — replace with the firm's live Calendly handle
  calendlyUrl: 'https://calendly.com/medicalpatents/strategy-call',
  social: {
    linkedin: 'https://www.linkedin.com/in/johnbehles/',
  },
} as const;

export const ATTORNEY = {
  name: 'John Behles',
  honorific: 'Esq.',
  jobTitle: 'Registered U.S. Patent Attorney',
  // TODO-USER-REVIEW — confirm USPTO registration number and bar admissions
  usptoRegistrationNumber: 'XX,XXX',
  barAdmissions: ['State Bar (TODO-USER-REVIEW)'],
  education: [
    {
      degree: 'Juris Doctor (J.D.)',
      institution: 'University of Tulsa College of Law',
    },
    {
      degree: 'Bachelor of Science, Mechanical Engineering',
      institution: 'University of Tulsa College of Engineering',
    },
  ],
  yearsOfExperience: 20,
  affiliations: [
    {
      role: 'Legal Advisor',
      organization: 'PhyCap Fund',
    },
  ],
  linkedin: 'https://www.linkedin.com/in/johnbehles/',
  // TODO-USER-REVIEW — drop a headshot into /public/images/john-behles.webp
  headshot: '/images/john-behles.webp',
  headshotAlt: 'Portrait of John Behles, Esq., registered U.S. patent attorney',
} as const;

export const NAV_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/insights', label: 'Insights' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
] as const;

export const FOOTER_LINKS = {
  services: [
    { href: '/services/medical-device-patents', label: 'Medical Device Patents' },
    { href: '/services/freedom-to-operate', label: 'Freedom-to-Operate' },
    { href: '/services/patent-portfolio-strategy', label: 'Portfolio Strategy' },
    { href: '/services/patent-prosecution', label: 'Patent Prosecution' },
    { href: '/services/reexamination-and-appeals', label: 'Reexam & Appeals' },
    { href: '/services/litigation-support', label: 'Litigation Support' },
  ],
  industries: [
    { href: '/industries/surgical-robotics', label: 'Surgical Robotics' },
    { href: '/industries/implantables', label: 'Implantables' },
    { href: '/industries/diagnostics-imaging', label: 'Diagnostics & Imaging' },
    { href: '/industries/wearables-digital-health', label: 'Wearables & Digital Health' },
    { href: '/industries/drug-delivery', label: 'Drug Delivery' },
  ],
  firm: [
    { href: '/about', label: 'About John Behles' },
    { href: '/insights', label: 'Insights' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact' },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms' },
    { href: '/disclaimer', label: 'Disclaimer' },
  ],
} as const;
