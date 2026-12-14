# Page-by-page change summary

Release: Final Conversion Optimization and Production-Ready Release (requirements 1–24). Baseline: commit 09ada05 (Sales-2 design). Nothing was committed, pushed or deployed. Preview at http://127.0.0.1:8731/.

## Site-wide

- **Navigation (req 7):**
  - Four categories: Product · Solutions · Case Studies · Resources. **Book a Demo** is the only header button.
  - Current section highlighted; breadcrumbs include the category.
  - Footer columns match the menu.
- **CTAs (req 8):** one label, **Book a Demo**, always going to `book-a-demo.html`. At most one primary button per section. Secondary actions are text links.
- **Development-stage wording removed (req 3):** "Explore Product Demo" became "Take the Product Tour".
- **Claims softened (req 4).** Figures reconciled with the walkthrough video:
  - AED 3.2M erosion
  - AED 8.6M portfolio
  - AED 1.5M ready for billing
  - AED 1.4M collections
  - AED 800K gap
- **Demo company renamed** to match the video: Meridian Build, Commercial Tower, Residential Villas.
- **New shared scripts:**
  - `assets/config.js` (settings)
  - `assets/site.js` (visit context, booking-link decoration, consent-gated GA4/Clarity, event tracking, bot exclusion, `?datum_debug=1`)
  - `assets/region.js` (USA/GCC view: currency, terminology, footer switch)
- **Meeting message (req 20):** "30 minutes. No obligation. Personalized to your business." on the homepage, booking, solutions, use cases, tour, readiness and pricing pages.
- **SEO (req 21):**
  - canonical, Open Graph and Twitter tags on every page
  - `assets/og-image.jpg` (1200×630)
  - `sitemap.xml`, `robots.txt`
  - branded `404.html` (noindex)
  - base URL `https://datum.solulab.com/construction/`, changeable with one script
- **Brochure link (req 18)** in every footer (`data-track="brochure_download"`).
- **Performance and accessibility (req 23):**
  - 46 JPGs converted to WebP (3.4 MB → 1.7 MB)
  - hero image preloaded
  - decorative animations start only after the first interaction
  - contrast fixes (amber and green tags, warning text)
  - footer headings and step headings in the correct order
  - links inside text underlined
  - redundant logo aria-labels removed
- **Short campaign paths:** 42 in `vercel.json` (req 15).

## Pages

| Page | Changes |
|---|---|
| `index.html` Homepage | **Req 6:** seven sections (hero with the brief's headline and one Book a Demo button; trust; three challenges; 60-second video; solutions by contractor type; delivery and phased implementation; book a demo). 2,037 → 968 words. **Req 1:** six unproven construction customer logos removed; corporate logos labelled "SoluLab clients". **Other:** calculators, resources grid and inline form moved to their own pages; hero image preloaded (req 23); exact meeting message (req 20) |
| `book-a-demo.html` Booking | **Req 5:** new page. Three required fields; optional details folded; region from timezone; UTMs, landing page, segment, role, challenge and ROI/readiness context carried in; spam trap; 24-hour duplicate guard; honest states: "request is in, nothing booked until confirmed" without a calendar, "booked" only on a calendar confirmation; failure keeps the data and shows the sales email. **Req 20:** "We will cover:" list |
| `capabilities.html` Modules | **Req 10:** module explorer (one module at a time, outcome, top three features, full-width product screen, details folded, keyboard and `#module` links). Five product screens from the walkthrough video. "What ships, what is configured, what is built for you" panel. 3,100 → 2,100 visible words |
| `product-demo.html` Walkthrough | **Req 9:** 5-minute walkthrough with English captions (83 cues, on by default), transcript panel, video progress events. **Req 6:** the three live calculators moved here from the homepage. New title, heading and description (req 7) |
| `interactive-demo.html` Product tour | **Req 11:** rebuilt as a clickable DATUM workspace with seven views (command center, cost, procurement, site, billing, cash, AI briefing). Personalization by contractor type, role, region and challenge; six-step guided tour; outcome-based Book a Demo; `?view=` links |
| `solutions.html` Solutions | **Req 12:** picker for contractor type (six), role and challenge; only the chosen panel shows (three challenges, three solutions, KPIs, one CTA carrying the segment, visual); shareable links; company-size section folded |
| `construction-erp-use-cases.html` Use cases | **Req 13:** six featured use cases first; 20-card library with filter, count, `?uc=` deep links and copy-link; "How it works" folded |
| `construction-erp-case-studies.html` Case studies | **Req 2:** KEC TrackPlanner featured first (client deployment); BuildFlow labelled "solution showcase"; invoice project labelled "validation targets, not results". Excluded from the US currency conversion (published figures stay as published) |
| `roi-calculator.html` ROI | **Req 16:** simple/advanced modes; conservative/expected/ambitious scenarios; USD/AED/SAR/QAR; payback, 3-year net, ROI, working capital shown separately; 3-year table; warnings; print report and CSV; estimate carried to booking |
| `readiness-assessment.html` Readiness | **Req 17:** one question at a time with progress, keyboard support, back/skip, saved progress; result with score ring, area bars, three recommendations linked to modules and use cases, print/PDF; Book a Demo shown only after the result, carrying the score |
| `pricing.html` Pricing | **Req 19:** "Most popular" removed; one-time vs recurring labels; free vs paid section; comparison rows for cost type and recurring cost; FAQ on free demo and recurring cost; option cards use text links (req 8) |
| `integrations.html` Integrations | **Req 19:** "Available as standard" (ERPNext/Frappe core) vs "Built for your project" split, with chips and legend |
| `security.html` Security | **Req 4:** claims softened (encryption, audit trail, peer review, pen testing). Commitments await approval (see dependencies) |
| `faq.html` FAQ | **Req 4:** answers and structured data softened. **Req 19:** new "Getting started" category (free demo, paid sprint, one-time vs recurring, USA with unconfirmed features); 19 questions |
| `404.html` | **Req 21:** new branded not-found page with key links; served with status 404 |
| `construction-erp-brochure.pdf` | **Req 18:** new 8-page brochure (cover, challenges, product screens, 10 modules, AI and solutions, delivery record with honest labels, implementation, next step). 15 tracked links; no prices. Source in `launch-report/brochure/` |
| `vercel.json` | 42 short campaign redirects (temporary, query preserved). Headers unchanged |
| `.vercelignore` | Excludes the original JPGs (WebP served) and the launch report |
