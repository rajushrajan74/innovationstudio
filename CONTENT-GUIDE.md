# Content guide

How to update the website without touching layouts or code.

## Changing contact details

Edit `src/data/business.ts`. The phone number, email, WhatsApp link and location update everywhere:
header, footer, contact page and structured data.

- Social links appear only after you fill in a URL.
- `mapsUrl` adds a "Get directions" link on the contact page once filled.
- `streetAddress` and `postalCode` go into structured data only once filled.

## Adding a project

1. Put the images in `src/assets/projects/<project-slug>/`. Use the original, highest-quality files
   (JPEG or PNG, at least 2000 px on the long side). The site creates the smaller versions.
2. Create `src/content/projects/<project-slug>.md`. The file name becomes the address:
   `contemporary-courtyard-residence.md` → `/projects/contemporary-courtyard-residence/`.
3. Copy this template:

```md
---
title: Contemporary courtyard residence
summary: One or two sentences describing what the images actually show.
categories: [residential, contemporary]   # residential, contemporary, traditional-kerala, interiors, visualisations, commercial
presentation: visualisation              # visualisation, built, interior, under-construction
cover: ../../assets/projects/contemporary-courtyard-residence/front.jpg
coverAlt: Two-storey house with a sloped tiled roof and a shaded front verandah, 3D render
featured: true      # show on the homepage
homeHero: false     # true on ONE project only: its cover becomes the homepage hero
order: 10           # lower numbers appear first
gallery:
  - src: ../../assets/projects/contemporary-courtyard-residence/side.jpg
    alt: Side view showing the car porch and first-floor balcony
    kind: render    # render, photograph, interior, construction
# Only add these when the client has confirmed them:
# location: Kochi, Kerala
# year: 2025
---

A short paragraph about the visible design features: roof form, materials, openings, verandahs.
```

Rules for project content:

- `presentation` and each image's `kind` must be accurate. A 3D render is never labelled as a completed building.
- Do not add a location, year, area, budget or client name unless the client has confirmed it.
- Different views of the same building belong in one project's gallery, not separate projects.
- Write alt text that describes what is in the image. Mention when it is a render.
- Add `draft: true` to hide a project from the live site while you work on it.

Categories with no projects are hidden from the filter automatically.

## Editing a service page

Each service is a Markdown file in `src/content/services/`. The top section holds the summary,
benefits, "what this may include" list, FAQs and related services. The paragraphs below it are the main text.

Keep the safeguards in place: no guaranteed permit or loan approvals, and no implied government affiliation.

## Adding team members

Fill in `src/data/team.ts`. The team section on the About page appears automatically once there is at
least one entry. Only use details the person has supplied or approved.

## Replacing the wordmark with the logo

Put the approved logo SVG in `src/assets/` and update `src/components/common/Wordmark.astro`.
Replace `public/og-default.png` (1200 × 630) with an approved image for social sharing.

## Adding a guide (article)

Guides are the site's blog. They bring in people searching for answers ("K-SMART permit process",
"building estimate for home loan") and lead them to a service.

1. Create `src/content/guides/<guide-slug>.md`. The file name becomes the address: `/guides/<guide-slug>/`.
2. Copy this template:

```md
---
title: How to plan a house on a small plot in Kochi
seoTitle: Small Plot House Design in Kochi, Practical Planning Tips   # what shows in Google, about 60 characters
description: 'One or two sentences for Google results, under 170 characters.'
summary: One sentence shown under the title and on the guides list.
published: 2027-01-15
# updated: 2027-03-01     # add when you revise it
featured: false           # true pins it to the top of the list and the homepage
related:                  # service pages to link (file names in src/content/services)
  - building-design-planning
faqs:                     # optional, shown at the end and given to Google as FAQ data
  - q: A question people ask?
    a: A short, accurate answer.
---

The article in Markdown. Use ## for section headings, - for lists, **bold** for key terms.
Link to services like [house design](/services/building-design-planning/).
```

Rules: write for homeowners, answer one question well, and stay factual. Do not state fees, rates,
cost per sq ft or timelines unless confirmed. Do not promise permit or loan approval. If a value in the
top section contains a colon followed by a space, wrap the whole value in single quotes.

## Analytics, ads and Search Console

All IDs live in `src/data/marketing.ts`. While a value is empty nothing loads. Once filled:

- `ga4Id`: Google Analytics. Calls, WhatsApp taps, email taps and enquiry forms are sent as `contact` and `generate_lead` events.
- `googleAdsId` and `googleAdsConversions`: Google Ads conversion tracking for the same actions.
- `metaPixelId`: Meta Pixel (`Contact` and `Lead` events).
- `cloudflareBeaconToken`: cookie-free Cloudflare Web Analytics.
- `googleSiteVerification` and `bingSiteVerification`: Search Console and Bing verification meta tags.

The privacy policy switches to describing analytics automatically when any of these is set.
The Content Security Policy in `public/_headers` already allows these providers.

## Local pages

`/house-design-kochi/` is the landing page for Kochi searches. Only add a page for another town if you
can write genuinely local content for it (local bodies, ground conditions, projects there). Copies
with the town name swapped can harm search rankings.

See `docs/DIGITAL-MARKETING-PLAN.md` for the marketing plan.
