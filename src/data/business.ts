/**
 * Single source of truth for business details.
 * Every page, the footer, the contact links and the structured data read from here.
 */

export const business = {
  name: 'Innovations Architectural Studio',
  shortName: 'Innovations',
  tagline: 'Architecture, permits, estimates and interiors',
  description:
    'An architectural design and planning studio serving Kochi and across Kerala: house design, building plans, K-SMART permit drawing assistance, bank loan estimates, 3D visualisation and interior design.',
  /** The main market the site is written for. Used in titles, headings and structured data. */
  primaryArea: 'Kochi',

  phone: {
    display: '+91 7736273953',
    e164: '+917736273953',
  },
  email: 'innovationsarchitecturalstudio@gmail.com',

  whatsapp: {
    number: '917736273953',
    message:
      'Hello Innovations Architectural Studio, I would like to discuss a building design or architectural project.',
  },

  address: {
    locality: '',
    city: '',
    region: 'Kerala',
    regionCode: 'KL',
    country: 'India',
    countryCode: 'IN',
    // Add once confirmed. Leave empty to keep them off the site and out of structured data.
    streetAddress: '' as string,
    postalCode: '' as string,
  },

  // Add a Google Maps link once the exact studio location is confirmed.
  mapsUrl: '' as string,

  // Add only verified profiles. Empty entries are never rendered.
  social: {
    instagram: '' as string,
    facebook: '' as string,
    linkedin: '' as string,
    youtube: '' as string,
  },

  /** Places the studio works in. The first entries matter most for search; keep Kochi first. */
  areaServed: ['Kochi', 'Ernakulam', 'Alappuzha', 'Kerala'],

  /**
   * Opening hours for structured data and the contact page, e.g.
   * [{ days: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '09:30', closes: '18:30' }].
   * Leave empty until confirmed.
   */
  openingHours: [] as { days: string[]; opens: string; closes: string }[],
} as const;

export const telHref = `tel:${business.phone.e164}`;
export const mailHref = `mailto:${business.email}`;
export function buildWhatsappHref(message: string = business.whatsapp.message): string {
  return `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
export const whatsappHref = buildWhatsappHref();

export const locationLine = [
  business.address.locality,
  business.address.city,
  business.address.region,
]
  .filter(Boolean)
  .join(', ');

export const socialLinks = Object.entries(business.social)
  .filter(([, url]) => Boolean(url))
  .map(([network, url]) => ({ network, url: url as string }));
