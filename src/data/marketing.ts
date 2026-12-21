/**
 * Analytics, advertising and search-console settings.
 *
 * Everything here is OFF while empty: no third-party script is loaded and the
 * privacy policy keeps saying the site uses no analytics. Fill in an ID only
 * once the account exists, then rebuild. The CSP in public/_headers already
 * allows the providers listed here.
 */
export const marketing = {
  /** Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'. */
  ga4Id: '' as string,

  /** Google Ads account tag, e.g. 'AW-123456789'. */
  googleAdsId: '' as string,
  /**
   * Google Ads conversion labels (from Ads → Goals → Conversions → Tag setup),
   * e.g. 'AbCdEfGhIjk'. A click on a call, WhatsApp or email link, or sending the
   * enquiry form, reports the matching conversion.
   */
  googleAdsConversions: {
    call: '' as string,
    whatsapp: '' as string,
    email: '' as string,
    enquiry: '' as string,
  },

  /** Meta (Facebook / Instagram) Pixel ID, e.g. '1234567890123456'. */
  metaPixelId: '' as string,

  /** Cloudflare Web Analytics token (cookie-free). Optional alternative or addition to GA4. */
  cloudflareBeaconToken: '' as string,

  /** Search Console and Bing Webmaster verification codes (the content="..." value only). */
  googleSiteVerification: '' as string,
  bingSiteVerification: '' as string,
} as const;

export const hasGoogleTag = Boolean(marketing.ga4Id || marketing.googleAdsId);
export const hasTracking = hasGoogleTag || Boolean(marketing.metaPixelId);
export const hasAnyAnalytics = hasTracking || Boolean(marketing.cloudflareBeaconToken);
