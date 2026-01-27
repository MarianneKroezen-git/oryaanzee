# Claude.md — Ory aan Zee Website (Next.js App Router)

## 1) Project Summary
We are building a new marketing + direct booking website for **Ory aan Zee**, a boutique vacation rental brand with **three premium properties** near Egmond (NL).

Primary goals:
- Premium brand perception (boutique, calm, high-end)
- High conversion to direct bookings
- Clear differentiation between the three properties
- Trust and transparency (reviews, policies, fees, contact)
- SEO foundation for Egmond + luxury coastal stays
- Multi-language support: **NL/DE/EN**

## 2) Brand & Positioning
**Ory aan Zee** = small-scale, curated, high-quality coastal stays (not a marketplace).
Core attributes: calm, premium, personal, design-led, coastal/nature.
Tone of voice: warm-professional, confident, minimalist; avoid hype/urgency tactics.

### Keep from current site
- Calm, premium look & feel
- Photography-first storytelling
- Curated "only 3 homes" approach
- Direct booking orientation

### Must improve
- Stronger brand story ("About Ory aan Zee")
- Strong differentiation per property (identity pages + scannable highlights)
- Conversion: clearer CTAs, fewer clicks to availability/booking, better mobile UX
- Trust: reviews, clear policies, transparent fees
- SEO: Egmond guides + structured metadata

## 3) Properties (Content Source of Truth)
Property names (exact):
1. **Beach House**
2. **Beach Cottage**
3. **Duin Lodge**

### Individual identity / vibe
- **Beach House**: high-end, spacious, "hotel-level comfort by the sea", best for families/friend groups.
- **Beach Cottage**: intimate, charming, romantic/cozy beach house feeling, best for couples/small families.
- **Duin Lodge**: nature, privacy, quiet, outdoor living, family-friendly, dunes setting.

### Indicative price ranges per night (to confirm)
- Beach Cottage: €180 – €325
- Beach House: €350 – €750
- Duin Lodge: €300 – €600
Note: pricing varies by season; copy should say "from €X per night" with seasonal variation.

## 4) Booking Rules & Policies (Assumptions — confirm later)
Minimum stay:
- Low season: 2–3 nights
- High season/holidays: 7 nights

Changeover day:
- High season: typically Saturday
- Outside high season: flexible

Deposit & payment schedule:
- Deposit: 30% at booking
- Remainder: 4–6 weeks before arrival

Cancellation policy (default strict, boutique rentals):
- >30 days before arrival: free or small admin fee
- 30–14 days: 50%
- <14 days: 100%
Optional later enhancement: flexible vs non-refundable rates.

Cleaning fee:
- Show transparently as separate line item (recommended)

Security deposit:
- Yes, €300–€500 depending on property
- Prefer: pre-authorization or refundable deposit flow

## 5) Payments (TBD)
Payment methods to support:
- iDEAL
- Credit card
- Bank transfer

Provider:
- TBD: Mollie (NL-first) vs Stripe (international)

Invoice payments:
- "Invoice" means **pay in advance** via bank transfer (no pay-after-stay).

## 6) Features & Content Modules
### Required
- Home page: brand story + 3 properties overview + CTA to availability
- Property detail pages:
  - hero gallery
  - key highlights (capacity, bedrooms, bathrooms, location)
  - "perfect for"
  - amenities
  - availability & booking CTA (Reflex Holiday integration)
- Availability/search:
  - global date picker
  - show per-property availability & pricing
- Booking funnel:
  - select dates → guest details → confirmation → payment instructions (provider TBD)
- Reviews:
  - curated internal reviews + optional external references (Google/Airbnb)
- Policies & FAQ:
  - cancellation, deposit, cleaning fee, security deposit, check-in/out, house rules
- Contact:
  - contact form (Supabase) + direct contact details

### Recommended
- Blog/Guides (Sanity):
  - Egmond tips, restaurants, dunes, seasonality, family activities (SEO)
- Last-minute availability:
  - shown only when relevant; keep premium feel (no loud discount banners)

## 7) Tech Stack (Fixed)
- Framework: **Next.js 16.1.4 (App Router)**
- Frontend: **React 19**, **TypeScript**
- Styling: **Tailwind CSS 4**
- UI: **shadcn/ui (Radix UI)**
- Animations: **Framer Motion**
- Icons: **lucide-react**
- i18n: **next-intl (NL/DE/EN)**
- CMS: **Sanity**
- DB: **Supabase** (forms + reviews storage)
- Bookings: **Reflex Holiday API**
- Payments: TBD (**Mollie** vs **Stripe**)
- Hosting: TBD (likely **Vercel**)

## 8) Architecture & Code Conventions
### Next.js App Router
- Use `app/[locale]/...` routing with `next-intl`.
- Keep server components by default; use client components only where needed (forms, date pickers, interactive filters).
- Data fetching:
  - Sanity content: server-side fetch in route segment or dedicated server utilities.
  - Reflex API: server-side fetch; avoid exposing API keys in client.
  - Supabase: server actions or route handlers; do not place secrets client-side.

### TypeScript
- Strict typing for:
  - Sanity schemas and GROQ query results
  - Reflex API responses
  - Supabase table rows
- No `any` unless explicitly unavoidable; prefer type guards.

### Styling (Tailwind 4 + shadcn/ui)
- Use shadcn primitives for consistent UI.
- Prefer utility-first; keep bespoke CSS minimal.
- Maintain consistent spacing/typography scale and generous whitespace.

### Animations (Framer Motion)
- Use subtle, premium transitions:
  - fade/slide-in on section load
  - reduced motion support
- Avoid heavy parallax or distracting motion.

### Icons (Lucide)
- Use Lucide icons consistently for amenities and UI affordances.

### File/Folder conventions (suggested)
- `app/[locale]/(site)/...` marketing pages
- `app/[locale]/(booking)/...` booking-related routes
- `components/` shared UI and section components
- `lib/` API clients, helpers, formatters, i18n utilities
- `sanity/` schemas + queries + client config
- `supabase/` client config + types
- `types/` shared domain types (Property, Booking, Review)
- `public/` static assets (fallback images, icons)

### Quality gates
- Ensure Lighthouse targets:
  - Performance/SEO/Best Practices ≥ 90 (aspirational)
- Strong Core Web Vitals:
  - optimize images (Next Image), lazy load galleries
- Accessibility:
  - semantic HTML, keyboard nav, good contrast, aria for dialogs/menus

## 9) i18n Requirements (next-intl)
- Languages: **NL, DE, EN**
- All user-facing strings must be in translation files (no hardcoded copy).
- Content strategy:
  - Sanity supports localized fields OR separate documents per locale (choose and enforce one approach).
- URLs should include locale prefix (e.g., `/nl`, `/en`, `/de`).

## 10) Content Models (Sanity) — High-Level
Minimum Sanity document types:
- `siteSettings` (global nav, footer, contact details, social links, SEO defaults)
- `property` (Beach House / Beach Cottage / Duin Lodge)
  - localized title/slug/description
  - gallery
  - highlights (guests, bedrooms, bathrooms, location label)
  - amenities (structured list)
  - "perfect for" bullets
- `page` (static pages: About, Policies, FAQ)
- `post` (blog/guide content)
- `review` (optional in Sanity if not only in Supabase)

Note: reviews can live in Supabase for form ingestion + moderation; Sanity can host curated/approved reviews for publishing.

## 11) Data & Integrations
### Reflex Holiday API (Bookings)
- **API URL:** https://reflexapiv2-booking.azurewebsites.net
- **Docs:** https://www.reflexholiday.nl/OnlineHelp/UI2/apiv2.html
- **Language IDs:** nl=1, en=2, de=3
- Provide:
  - availability by date range per property
  - pricing per night / total
  - booking creation
- Implement resilient error states:
  - API downtime → friendly fallback messaging + contact option
- Cache where appropriate (short-lived) to avoid rate limits.

### Sanity CMS
- **Project ID:** a4tyd4qu
- **Dataset:** production
- **Studio:** http://localhost:3000/studio

### Supabase (Forms & Reviews)
- **Project:** xgmzxrtxyaxvrwfmtokv
- **Tables:** contact_messages, newsletter_subscribers, reviews
- Contact form submissions saved in Supabase.
- Reviews:
  - store raw submissions in Supabase
  - moderation status field
  - publish only approved reviews (either via Supabase query or curated sync to Sanity)

Security:
- Use environment variables for keys.
- No service role keys client-side.

## 12) SEO Requirements
- Per-page metadata:
  - title/description
  - canonical
  - Open Graph + Twitter
- Structured data (JSON-LD):
  - Organization (Ory aan Zee)
  - LodgingBusiness / VacationRental style schema where applicable
- Content SEO:
  - Egmond location pages + blog posts
  - internal linking from posts to property pages

## 13) UX Principles
- Premium editorial layout: whitespace, large typography, restrained UI
- Photography leads; text reassures and differentiates
- Consistent CTAs: "Bekijk beschikbaarheid", "Boek nu", "Vraag informatie"
- Avoid clutter, popups, aggressive urgency tactics
- Make policies and fees transparent and easy to find

## 14) Design System
### Colors
- **Accent/Gold:** `#b8956b` (hover: `#a07d5a`)
- **Background warm:** `#f9f7f4`
- **Text:** gray-800, gray-600

### Style
- Light and airy design
- Rounded corners (rounded-2xl, rounded-full)
- Subtle shadows
- Font: Light weight headers
- Generous whitespace

## 15) Open Decisions (Track Here)
- [ ] Hosting: Vercel vs alternative
- [ ] Payments: Mollie vs Stripe, and final payment flow (pre-auth for deposit?)
- [ ] Final policies:
  - min stay and changeover rules by season
  - cancellation text (legal final wording)
  - cleaning fees amounts per property
  - security deposit amount per property
- [ ] Review source strategy: internal only vs Google/Airbnb integration

## 16) Content Checklist (To finalize)
- [ ] Final "from" prices per property
- [ ] Exact rules (min-stay, changeover) and seasonal definitions
- [ ] Final cancellation policy wording
- [ ] Cleaning fee + deposit amounts
- [ ] Payment provider choice
- [ ] Brand story paragraph + host profile (optional)
- [ ] Photo set per property (hero + gallery)
- [ ] First 5 blog posts outline + local tips list

## 17) Non-goals
- No discount-platform aesthetics
- No aggressive urgency marketing
- No marketplace features beyond the 3 homes

## 18) Commands
```bash
npm run dev      # Development server (localhost:3000)
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint
```

## 19) Routes
- `/[locale]` - Homepage
- `/[locale]/vakantiehuizen` - Properties overview
- `/[locale]/vakantiehuizen/[slug]` - Property detail
- `/[locale]/over-ons` - About page
- `/[locale]/egmond-aan-zee` - Location/area page
- `/[locale]/contact` - Contact page
- `/[locale]/beleid` - Policies page
- `/[locale]/blog` - Blog overview
- `/[locale]/blog/[slug]` - Blog post
- `/studio` - Sanity Studio (no locale)
