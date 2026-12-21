# Digital marketing plan: Innovations Architectural Studio

Goal: more enquiries (calls and WhatsApp messages) from people planning to build or renovate in **Kochi first, then the rest of Kerala**.

Most local clients find a designer in one of three ways: a Google search ("house plan Kochi", "architect near me"), Instagram or Facebook while browsing ideas, or a recommendation. The plan covers all three, in order of impact for the money and effort.

---

## Week 1: foundations (free, highest impact)

### 1. Go live on the real domain
- Buy a domain (for example `innovationsarchitecturalstudio.com` or a shorter `.in`).
- In Cloudflare Pages set `SITE_URL=https://www.your-domain` and redeploy. This switches on canonical URLs, the sitemap and full structured data.

### 2. Google Business Profile (the most important item on this page)
This is what appears in Google Maps and in the map results for "architect near me" or "building design Kochi".
- Create it at business.google.com. If you do not want a public address, set it up as a **service-area business** and list Kochi, Ernakulam and Alappuzha (add other districts only if you take work there).
- Primary category: **Architectural designer** (use **Architect** only if a Council of Architecture-registered architect leads the studio). Secondary categories: Interior designer, Building design company, Drafting service.
- Use the same name, phone and website as the site: *Innovations Architectural Studio*, +91 7736273953.
- Add 20+ images (renders clearly labelled as 3D, plus real photos of the studio and team), the services list, and opening hours.
- Post weekly: a project image, a tip from a guide, or a "permit or loan estimate help" offer.
- **Reviews:** after every finished stage, send happy clients the review link on WhatsApp. Aim for 2–4 genuine reviews a month and reply to every one. Never buy or write reviews.

### 3. Search Console and Bing
- Add the domain in Google Search Console, then paste the verification code into `src/data/marketing.ts` → `googleSiteVerification`.
- Submit `https://your-domain/sitemap-index.xml`.
- Do the same in Bing Webmaster Tools (it can import from Search Console).

### 4. Measurement
- Create a GA4 property and put the ID in `marketing.ga4Id`. The site then records every call tap, WhatsApp tap, email tap and enquiry form as a conversion, along with which page and button it came from.
- In GA4, mark the `contact` and `generate_lead` events as **key events**.
- Ask every new enquiry "How did you find us?" and keep a simple sheet: date, source, service, location, outcome.

### 5. Consistent listings (citations)
List the business with exactly the same name, phone and website on: Justdial, Sulekha, IndiaMART, Houzz, Facebook Page, Instagram, LinkedIn. Add each profile URL to `src/data/business.ts` → `social` so it shows on the site and in the structured data.

---

## Month 1–3: content and social (low cost, compounding)

### Website content
The site now has a Kochi landing page and four guides. Publish **two new guides a month** (see CONTENT-GUIDE.md). Ideas, in rough priority order:
1. Documents needed to build a house in Kerala (checklist)
2. Traditional Kerala house vs contemporary: what changes in the plan
3. How to plan a house on a small plot in Kochi
4. Renovating an old Kerala house: what to keep, what to change
5. What a 3D elevation shows (and why to get one before building)
6. Planning a home for elderly parents: ground-floor bedroom, ramps, bathrooms
7. Kitchen and work-area planning for Kerala homes
8. Questions to ask before hiring a building designer

Each guide should answer one question people actually type into Google, link to the matching service page, and end with the call or WhatsApp prompt (the layout does this automatically).

Add a new project whenever you have one, with honest labels (3D render vs photograph). Real completed-house photographs are the single best trust signal you can add.

### Instagram and Facebook (organic)
- Post 3–4 times a week: before/after renders, plan-to-3D reveals, short reels walking through a render, quick tips ("3 things to check before buying a plot in Kochi").
- Captions in English with a Malayalam line. Use local hashtags such as #kochi #ernakulam #keralahome #keralahomedesign #keralahouse #homeplanner #3delevation.
- Put the WhatsApp link in the bio, and a "Get a quote" button on Facebook.

---

## Paid ads (start small, measure, then scale)

Turn ads on only after GA4 tracking is live, so every rupee can be traced to calls and WhatsApp messages.

### Google Search Ads (people already looking)
- Location: Kochi + 25–30 km radius to start (add Alappuzha and other districts later).
- Campaign "House design": keywords like *house plan kochi*, *building plan kerala*, *house design kochi*, *3d elevation kochi*, *home design ernakulam*.
- Campaign "Permit and estimate": *k smart building permit*, *building permit drawing kerala*, *building estimate for home loan*.
- Add negatives: *free*, *job*, *course*, *software*, *salary*, *pdf download*.
- Use a **call asset** with the studio phone number, and send clicks to the matching service page or `/house-design-kochi/`.
- Put the Ads ID and conversion labels in `src/data/marketing.ts`.

### Meta Ads (Instagram and Facebook, people dreaming about a home)
- Audience: Kochi + 30 km, age 28–55, interests in home construction, interior design, home loans; also NRIs from Kerala in the UAE, Saudi Arabia, Qatar and elsewhere in the Gulf who are planning a house back home.
- Creative: your best 3D renders and reels. Objective: **Messages (WhatsApp)** or **Leads**.
- Put the Pixel ID in `marketing.metaPixelId`.

### Suggested starting budget
Start with a test you are comfortable losing, for example ₹300–500 a day split between Google and Meta, for 4 weeks. Then keep what produces enquiries at an acceptable cost and drop the rest. Judge on **cost per real enquiry**, not clicks.

---

## What to measure every month

| Metric | Where |
| --- | --- |
| Calls, WhatsApp taps, enquiry forms | GA4 → Key events |
| Enquiries by page and button | GA4 → `link_location` parameter |
| Search impressions and clicks for "Kochi" queries | Search Console → Performance |
| Google Business Profile calls, direction requests, website clicks | Business Profile → Performance |
| New reviews | Business Profile |
| Cost per enquiry by campaign | Google Ads / Meta Ads |
| Enquiries → paying clients | Your enquiry sheet |

Review monthly, double down on what works, and add a guide or project for every service that is getting interest.

---

## Things to confirm before using certain words

- **"Architect":** under the Architects Act, 1972, only people registered with the Council of Architecture may call themselves architects. The site uses "architectural studio" and "building design". Use "architect" in ads, the Business Profile category or page titles only if a registered architect leads the studio, and add their registration number to `src/data/team.ts`.
- **Numbers:** do not advertise counts of projects, years of experience, prices or timelines unless they are accurate and you can back them up.
- **Approvals:** never promise that a permit or loan will be approved. Only the local body or bank decides.
