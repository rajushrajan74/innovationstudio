import { business, socialLinks } from '@/data/business';

/** Absolute URL for a path, or undefined while the production domain is unset. */
export function absoluteUrl(path: string, site: URL | undefined): string | undefined {
  return site ? new URL(path, site).href : undefined;
}

/** Business entity. No ratings, reviews, opening hours or credentials are included. */
export function organizationSchema(site: URL | undefined) {
  const url = absoluteUrl('/', site);
  const { address } = business;
  const localityLine = [address.locality, address.city].filter(Boolean).join(', ');
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    ...(url && { '@id': `${url}#organization`, url }),
    name: business.name,
    description: business.description,
    telephone: business.phone.e164,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      ...(localityLine && { addressLocality: localityLine }),
      addressRegion: address.region,
      addressCountry: address.countryCode,
      ...(address.streetAddress && { streetAddress: address.streetAddress }),
      ...(address.postalCode && { postalCode: address.postalCode }),
    },
    areaServed: areaServed(),
    ...(business.mapsUrl && { hasMap: business.mapsUrl }),
    ...(site && {
      logo: absoluteUrl('/favicon.svg', site),
      image: absoluteUrl('/og-default.png', site),
    }),
    ...(socialLinks.length > 0 && { sameAs: socialLinks.map((s) => s.url) }),
    ...(business.openingHours.length > 0 && {
      openingHoursSpecification: business.openingHours.map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
    }),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: business.phone.e164,
      contactType: 'customer service',
      areaServed: 'IN',
      // Add 'ml' once Malayalam support is confirmed.
      availableLanguage: ['en'],
    },
    knowsAbout: [
      'Architectural design',
      'House design',
      'Building planning',
      'K-SMART building permit drawings',
      'Building estimates for home loans',
      'Interior design',
      '3D architectural visualisation',
      'Kerala architecture',
    ],
  };
}

function areaServed() {
  return business.areaServed.map((name) =>
    name === 'Kerala'
      ? { '@type': 'State', name: 'Kerala' }
      : { '@type': 'City', name, containedInPlace: { '@type': 'State', name: 'Kerala' } },
  );
}

export type Faq = { q: string; a: string };

export function faqSchema(faqs: Faq[]) {
  if (faqs.length === 0) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleSchema(
  a: { title: string; description: string; path: string; published: Date; updated?: Date; image?: string },
  site: URL | undefined,
) {
  const url = absoluteUrl(a.path, site);
  const home = absoluteUrl('/', site);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.published.toISOString().slice(0, 10),
    dateModified: (a.updated ?? a.published).toISOString().slice(0, 10),
    inLanguage: 'en-IN',
    ...(url && { url, mainEntityOfPage: url }),
    ...(a.image && site && { image: absoluteUrl(a.image, site) }),
    author: home ? { '@id': `${home}#organization` } : { '@type': 'Organization', name: business.name },
    publisher: home ? { '@id': `${home}#organization` } : { '@type': 'Organization', name: business.name },
  };
}

export function websiteSchema(site: URL | undefined) {
  const url = absoluteUrl('/', site);
  if (!url) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${url}#website`,
    url,
    name: business.name,
    inLanguage: 'en-IN',
    publisher: { '@id': `${url}#organization` },
  };
}

export function serviceSchema(
  { name, description, path }: { name: string; description: string; path: string },
  site: URL | undefined,
) {
  const url = absoluteUrl(path, site);
  const home = absoluteUrl('/', site);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    ...(url && { url }),
    provider: home
      ? { '@id': `${home}#organization` }
      : { '@type': 'ProfessionalService', name: business.name },
    areaServed: areaServed(),
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbSchema(crumbs: Crumb[], site: URL | undefined) {
  if (!site) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: new URL(c.href, site).href,
    })),
  };
}
