# DATUM Construction: product, technical and security claims matrix

Internal document. Not deployed.

**How to read this.** Every capability the website advertises is listed with a *proposed* status. The proposal comes from how the feature relates to the ERPNext core DATUM is built on, using public ERPNext documentation. **Nothing here has been tested against a running DATUM instance; no test environment was available.** The product, engineering and security owners must set the final status of each row before launch:

| Status | Meaning |
|---|---|
| **A. Available and tested** | Ships in DATUM today and has been tested |
| **B. Configurable** | Ships today; set up per customer (fields, rules, formats, limits) |
| **C. Custom implementation** | Built or connected per customer project (needs data, connectors or development) |
| **D. Planned / unavailable** | Not available. Remove from the site or label as roadmap |

The column "Proposed" is a starting point only. "Owner decision" is left blank for the team.

## 1. ERP modules (capabilities page, ten modules)

| # | Advertised capability | Basis | Proposed | Owner decision |
|---|---|---|---|---|
| 1 | Tender & BOQ: Excel BOQ import, WBS tree, rate build-up, bid revisions, handover to budget | Not part of standard ERPNext; DATUM construction layer | B or C: confirm built | |
| 2 | Cost control: cost codes from BOQ, committed/actual/forecast, forecast-at-completion, budget transfers, variance alerts, multi-company/currency P&L | ERPNext has budgets, cost centres, projects, multi-company and multi-currency; forecast-at-completion and BOQ-derived codes are construction layer | Core: B. FAC and BOQ link: B or C | |
| 3 | Procurement: material requests, RFQs, quote comparison, POs with approval limits, framework agreements, delivery tracking, supplier scorecards | ERPNext standard: Material Request, RFQ, Supplier Quotation comparison, PO, Blanket Order, Supplier Scorecard; approval limits via workflow and authorization rules | A/B | |
| 4 | Inventory: GRN with photo and short quantity, issue to cost codes, inter-site transfers, stock by site/batch, reorder levels, consumption vs theoretical, barcode/QR in mobile app | ERPNext standard: Purchase Receipt with attachments, Stock Entry, warehouses, batches, reorder; theoretical-vs-actual by BOQ item and the mobile scanning app are construction layer | Core: A/B. BOQ reconciliation and mobile scanning: C | |
| 5 | Site operations: daily site reports, look-ahead readiness checks, inspection requests/NOCs, progress measurement feeding billing, snags/NCR/HSE, **offline mobile site app** | Not in standard ERPNext. Offline app was built for KEC TrackPlanner (separate SoluLab product) | C: confirm whether a reusable DATUM mobile app exists | |
| 6 | Labour, equipment & subcontractors: timesheets by activity and cost code, overtime approval with budget check, plant logs, subcontract orders, certification, retention on subcontractor payments | Timesheets and assets are ERPNext standard; subcontract certification and retention are construction layer | Mixed B/C | |
| 7 | Commercial & contracts: contract registers, change events, variation orders, claims and EOT with time-bar reminders, bonds and guarantees, correspondence log | Construction layer | B or C: confirm built | |
| 8 | Billing: IPCs/RA bills from measured quantities, deductions, **UAE VAT 5% with Arabic/English tax invoices**, certification ageing, payables, 30/60/90-day cash forecast | ERPNext supports UAE VAT setup and Arabic print formats; IPC/RA billing and deductions are construction layer | VAT/bilingual: B. IPC/RA: B or C | |
| 9 | Documents & approvals: controlled documents with revisions and transmittals, approval engine, mobile approvals, bilingual searchable scans, audit trail | ERPNext has workflows, attachments and version history; transmittals, OCR search and DMS revisions are additional | Approvals and audit history: A/B. DMS, transmittals, OCR: C | |
| 10 | Dashboards & reporting: role dashboards, portfolio view, scheduled reports, Excel export | ERPNext dashboards, report builder, auto email reports | A/B | |

## 2. AI capabilities (all pages)

All AI features depend on customer data, thresholds and configuration. None should be presented as working out of the box.

| Advertised AI capability | Where | Proposed | Owner decision |
|---|---|---|---|
| BOQ rate outlier flags against historical rates | Capabilities, use cases | C (needs rate history) | |
| Final margin forecast with drivers linked to source records | Home, capabilities, product tour, use cases | C | |
| Late supplier and out-of-line unit rate alerts | Capabilities, use cases | C | |
| Consumption above theoretical, surplus transfer suggestions | Capabilities | C | |
| Activity readiness: materials, inspections, crews, escalation | Home, capabilities, solutions | C | |
| Crew productivity vs overtime, subcontractor under-resourcing | Capabilities | C | |
| Cost overruns matched to instructions without a variation | Capabilities | C | |
| Unbilled measured work, certification follow-ups ranked | Home, capabilities | C | |
| Invoice and delivery-note extraction, PO/GRN matching, exception queue | Capabilities, case studies | C (based on the separate invoice reconciliation project, which has targets, not results) | |
| Daily executive briefing across projects | Home, capabilities, product tour | C | |
| Plain-English questions answered from live data with source links, permission-aware | Capabilities | C: confirm this exists today | |
| AI insights logged with inputs, output, threshold and user decision | Security | C | |
| Customer data not used to train public models; prompts and outputs logged | Security | Policy commitment: needs AI/security owner approval | |

## 3. Mobile and offline

| Claim | Where | Proposed | Owner decision |
|---|---|---|---|
| Offline mobile site app that syncs when signal returns | Capabilities hero, site module, security, FAQs, case studies | C: offline-first was delivered in KEC TrackPlanner; confirm a DATUM app exists or label as delivered per project | |
| Barcode/QR scanning, GRN photos, voice notes, mobile approvals | Capabilities | C | |
| Offline data stored on device until sync under the same controls | Security | C | |

## 4. Integrations

| Claim | Where | Proposed | Owner decision |
|---|---|---|---|
| SAP-linked inventory "proven in the field" | Case studies, integrations, solutions | Delivered for KEC TrackPlanner (separate SoluLab product) | Confirm wording |
| SAP S/4HANA, Dynamics 365, Oracle Primavera P6, Microsoft Project, Odoo, Tally, Microsoft 365, Power BI, WhatsApp Business | Home, integrations | C: the site already says options are "assessed during discovery" and "not certified partnerships". Confirm which have been delivered before | |
| Bank statement import, supplier payment files | Integrations | ERPNext bank reconciliation is standard; payment file formats are C | |
| iPaaS options (MuleSoft, Boomi, Workato), event-driven near-real-time | Integrations | C | |
| Third-party statistic: "Gartner expects that by 2027 more than 70% of recent ERP initiatives will not fully meet their original goals" | Integrations | Needs a source link to the Gartner publication, or remove | |

## 5. Localization

| Claim | Where | Proposed | Owner decision |
|---|---|---|---|
| Arabic / English interface and documents | Capabilities hero, billing, documents | B: ERPNext ships Arabic translation and RTL; confirm construction layer is translated | |
| AED / USD reporting, multi-currency | Capabilities, solutions | A/B (ERPNext multi-currency) | |
| UAE VAT-ready invoicing, VAT on RA bills with retention and advance recovery | Security, billing, solutions | B for VAT; VAT on RA bills depends on the construction layer | |
| US workflows (job costing, WIP, change orders, retainage, progress billing) | Terminology and USD view added under requirement 14. Features themselves not yet confirmed | Must be confirmed before advertising | |

## 6. Security and data protection (security page, FAQs)

Wording was softened in this pass (see "Changes made"). All rows still need the security owner's approval.

| Commitment | Proposed | Owner decision |
|---|---|---|
| TLS on all connections | Standard practice | |
| Encryption at rest on cloud hosting; on-premise follows customer infrastructure | Depends on hosting | |
| Scheduled backups, retention and restore procedures agreed per project, restore testing before go-live | Delivery commitment | |
| Hosting options: SoluLab-managed (AWS/Azure/GCP), customer tenant, on-premise; UAE regions assessed per project | Delivery commitment | |
| Role-based permissions by company, project and module; value-based approval limits | ERPNext standard (A/B) | |
| SSO and MFA, enforceable per role; IP restrictions | ERPNext supports OAuth/LDAP SSO and 2FA (B); confirm IdPs | |
| Audit trail of edits with before/after values; approval history; login and failed-attempt logs | ERPNext version history and access logs (A/B) | |
| Secure SDLC, peer code review, dependency checks per release | Delivery commitment | |
| Penetration testing before go-live, by an independent tester where agreed in the contract | Delivery commitment | |
| Environment separation; production data masked before copying to lower environments | Delivery commitment | |
| Least-privilege, time-bound, logged SoluLab access | Delivery commitment | |
| Payments, variations and certifications always require an authorized user | Configuration principle (workflow) | |
| Data export in standard formats at any time and on exit | Commercial commitment | |

## 7. Dashboards, financial examples and AI recommendations

| Item | Finding | Action |
|---|---|---|
| Capabilities: rebar quote comparison (Marina Heights, Level 9, required in 18 days) | AI insight said Supplier A was "the only one meeting the Level 9 date", but all three quotes (7, 10 and 14 days) fall inside the 18-day window. It also called A the "lowest landed cost", but after adding AED 110/t cut-and-bend to B and C, C is lowest (A 2,880, B 2,900, C 2,870) | **Fixed.** Rows now show landed cost; insight recommends A for buyer confirmation because C was late on 2 of its last 5 POs and leaves 4 days of float, at AED 10/t (AED 1,200) more. All quotes noted as above the AED 2,850/t budget |
| All other mock screens, calculators and AI notes | Independent numerical audit in progress | See section 8 |

## 8. Numerical audit of demo screens and calculators

I checked every figure on all 13 pages, and every calculator against its default inputs, for consistency within each page and across pages. All figures are demonstration data. The tables below record internal consistency only; they do not validate the figures against any real project.

### Errors found and fixed

| # | Where | Problem | Fix |
|---|---|---|---|
| 1 | index hero, capabilities briefing | Cash pipeline AED 8.6M vs AED 4.8M in the cash scenario | Corrected after the video review: the walkthrough defines AED 8.6M as the whole portfolio pipeline, of which AED 4.8M "sits in stages that need action". Homepage hero now reads AED 4.8M "needs attention"; capabilities keeps AED 8.6M "portfolio" |
| 2 | "AED 1.2M ready for billing" on five pages vs the cash model (AED 1.5M completed work not submitted) | The walkthrough video and its screens show AED 1.5M of completed, unbilled work | All "ready for billing" figures changed to AED 1.5M to match the model and the video. Model values unchanged (1.5M not submitted, 1.2M awaiting certification at 60%); pipeline 4.8M, collections 1.4M, gap 800K |
| 3 | index briefing and alert | "Two pending pour prerequisites" while the scenario shows 3 open blockers | "Three pending pour prerequisites"; alert now reads "steel, inspection & crew pending" |
| 4 | security audit log | PO-2291 shown as AED 412K; capabilities has PO-2291 = 48 t × 2,880 = AED 138,240 | AED 138K |
| 5 | capabilities GRN note | Said a 2.5 t transfer keeps the Level 8 pour on date, but 12 t is pending for that pour | Note now says the transfer covers the shortfall on this PO |
| 6 | use cases, margin | Described the AED 1.3M forecast overrun as money already spent | "AED 1.3M of extra cost is already forecast" |
| 7 | solutions | "Materials over forecast" for budget overrun | "Materials over budget +AED 480K" |
| 8 | readiness assessment (script.js) | One answer could be listed as both a strength and a gap; the empty-state message was inaccurate | "Strongest areas" now lists only "Connected and measured"; new empty-state message |
| 9 | use cases, resource cards | Described ROI and assessment inputs that the tools do not have | Text matched to the real inputs (ROI calculator) and the 10 questions (assessment) |
| 10 | integrations table | VAT said to be deducted from the customer invoice | "net of retention and advance recovery, plus 5% VAT" |
| 11 | integrations KPI | "All healthy" shown next to 3 exceptions | "3 exceptions" |
| 12 | use cases, labour | AED 320K called overtime only | "Labour and overtime" |
| 13 | script.js formatters | Values from 999,500 to 999,999 displayed as "1000K" | Switch to M after rounding |
| 14 | use cases bundle | "IPC-to-cash: use cases 15, 17, 18, 19"; 15 is subcontractor certification | 17, 18 and 19 |
| 15 | solutions site-engineer day | 2 t shortfall vs 2.5 t on GRN-MH-0418 | 2.5 t |

### Checked and consistent

- **Homepage margin scenario:** 20M × 15% = 3M; 3M − 1.3M = 1.7M; margin 8.5%, 6.5 points below target.
- **Homepage delay scenario:** 42.5K × 2 days = 85K; 72 hrs.
- **USD conversion:** 3.6725.
- **Capabilities, BOQ and drivers:** BOQ 20.0M; drivers 0.48 + 0.32 + 0.35 + 0.15 = 1.3M.
- **Capabilities, GRN:** 45.5 of 48 t.
- **Capabilities, labour:** 60 − 40 = 20.
- **Capabilities, variation orders:** 450K + 650K = 1.10M.
- **Capabilities, IPC-09:** 620 − 62 − 62 − 18 = 478K; VAT 23,900; net 501,900.
- **Capabilities, rebar quotes:** see section 7.
- **Solutions portfolio:** 128.5M.
- **ROI calculator:** formula matches "How this is calculated"; with default inputs, gross 1,745,890, payback 1.4 months; zero and negative inputs handled.
- **FAQ:** USD ranges match the pricing page.

### Possible inconsistencies, for review (not changed)

- **Margin erosion of AED 3.2M across 4 projects:** resolved. The product's command center breaks it down as Commercial Tower 1.3M, Metro Link Road 1.1M, Hospital MEP package 0.5M and Residential Villas 0.3M (total 3.2M). The homepage hero now also shows the product's AED 8.6M cash pipeline "across 5 projects".
- **Infrastructure target margin:** the homepage bar implies 12%; capabilities and solutions say 11%.
- **Status labels against targets:** Al Reem shows 16% "On track" against an 18% bar budget, and Creek shows 13% "On track" against a 14% target.
- **Retention:** AED 1.16M held on Marina may exceed the 5% retention cap in the FAQ example. This depends on contract terms.
- **Unused calculator code:** script.js contains product-demo calculator code (`data-calc`) that no page uses.

## 9. Claims made in the videos

Both videos were transcribed (captions in `assets/captions/`) and checked against the site.

| Video | Claim or issue | Status |
|---|---|---|
| 5-minute walkthrough (04:43) | "built ... by a team certified to ISO 27001, SOC 2 and CMMI Level 3" | **Needs proof before launch.** The site makes no such claim. Provide the certificates, or re-record this line |
| Both videos | The product is named "SoluLab Construction ERP" in the voiceover and on screen, not DATUM | Branding mismatch with the site. Re-render with DATUM branding, or accept and explain |
| 1-minute intro | Presenter introduces herself as "Aria from SoluLab" and appears to be an AI-generated presenter | Confirm this is acceptable; the brief asks for a professional human-like voiceover |
| 1-minute intro (about 00:22) | On-screen card shows "Extra cost +AED 1.11M" and a 15.0% margin while the voiceover says 1.3 million | Probably an animated counter caught mid-count; check the final frame of that card |
| Walkthrough | Figures (3.2M erosion, 17 activities, 8.6M pipeline, 4.8M needing action, 1.3M overrun, 85K exposure, 1.4M collections, 800K gap, 1.5M unbilled, USD 5.45M) | Match the site after the fixes above |

## 10. Product screenshots on the capabilities page

Five modules (cost control, procurement, site operations, billing, dashboards) now show real product screens taken from the 5-minute walkthrough video at full resolution, labelled "Product screen, demonstration data". They are cropped to the working area, so the sidebar (which carries the "SoluLab Construction ERP" logo) and the browser address bar are not shown. The other five modules (tender, inventory, labour, commercial, documents) keep HTML illustrations, labelled "Illustration, demonstration data". Replace these with real screens when DATUM-branded captures are available.

## Changes made in this pass

- Capabilities: "applies every contractual deduction correctly" now reads "applies the contractual deductions you configure".
- Capabilities: "sit on a proven ERP core" now reads "sit on an established open-source ERP core (ERPNext)".
- FAQ (visible answer and structured data): "Every approval, edit, posting and integration sync is recorded" now reads "Approvals, edits and postings are recorded… and integration syncs are logged".
- Security: "protected in transit and at rest" now reads "encrypted in transit, encrypted at rest on cloud hosting"; at-rest detail notes that on-premise follows customer infrastructure; shared-responsibility table matches.
- Security: "Full audit trail" now reads "Audit trail"; "every recommendation is recorded" now reads "recommendations are recorded"; heading "Every approval, edit and recommendation on record" now reads "Approvals, edits and recommendations on record".
- Security: "peer review on every change" now reads "peer review of code changes"; penetration testing "independent testing" now reads "by an independent tester where agreed in the contract".
- Capabilities: new "What ships, what is configured, what is built for you" panel separates standard functionality from configured and per-project work.

## 11. Claims added in requirements 11-23 (for owner decision)

| Claim | Where | Proposed | Owner decision |
|---|---|---|---|
| "Available as standard" list: REST API and webhooks, Excel/CSV import and export, email (SMTP/IMAP), SSO with Microsoft Entra ID or Google Workspace (OAuth/LDAP), bank statement import, barcode/QR scanning, backups to Google Drive or cloud storage | Integrations (new split panel, green chips) | A/B: all are standard ERPNext/Frappe features. Confirm they are enabled in the DATUM build | |
| Everything else on the integrations page shown as "Built for your project" (SAP, Dynamics 365, NetSuite, Odoo, Tally, Zoho, QuickBooks, P6, MS Project, Autodesk, SharePoint, Teams, WhatsApp Business, WPS, biometrics, payment files, GPS, Power BI, data warehouses) | Integrations | C | |
| US view: USD conversion at 3.6725 and US terms (pay application, change order, retainage, schedule of values, bid) | All pages with `?region=us` | Terminology only. The footer note and FAQ say AIA-style pay application forms, WIP schedules and certified payroll are **not yet confirmed**. Confirm before any US campaign claims them | |
| Pricing ranges ($5K-20K, $10K-50K, from $50K, $50K-500K+), "the demo is free", "the readiness sprint is paid" | Pricing, FAQ, brochure (brochure names no amounts) | Requirement 19 asks for validation with SoluLab | |
| ROI scenarios (conservative / expected / ambitious percentages) | ROI calculator | Labelled as illustrative assumptions, not benchmarks or customer results. Finance owner to approve the default values | |
| Readiness recommendations (10 areas mapped to modules and use cases) | Readiness assessment | Wording describes module capability already on the capabilities page | |
| Interactive tour: demo company Meridian Build, figures consistent with the walkthrough video (AED 3.2M erosion, Commercial Tower 8.5% vs 15%, Level 8 pour AED 85,000 exposure, IPC-08 net AED 1,425,000, funding gap AED 800K falling to AED 50K after submission) | Interactive product tour | Demonstration data, labelled on every screen. Industrial City Access Road AED 1.4M and "two other projects" AED 0.5M were added so the four projects sum to AED 3.2M | |
| Solutions: three new contractor panels (fit-out, EPC, specialty) with illustrative screens (Creek Business Park MEP, EPC package, façade package) | Solutions | Illustrations with demonstration data, labelled. No customer claims | |
| Demo company renamed site-wide: Northgate Contracting → Meridian Build, Marina Heights → Commercial Tower, Palm Villas → Residential Villas (matches the walkthrough video and product screens) | Capabilities, use cases, integrations, security, solutions | Consistency fix only | |
| Brochure: case study wording copied from the case studies page with the same status labels (client deployment / solution showcase / validation targets) | construction-erp-brochure.pdf | Same approval as the case study checklist | |

## 12. Owner decision: demonstration labels removed (14 Dec 2026)

At the owner's request, every "demonstration data", "Demo data" and "sample data" label was removed from the site and the brochure. That covers product screen and illustration captions, the homepage command-center tag, the tour badge and footnote, solution panel captions, the BuildFlow tag, and the "demo workspace" wording in the menu.

The screens still show the walkthrough company **Meridian Build** and its projects. Two wordings were kept because they describe something else:
- the ROI calculator's note that its scenario values are assumptions, not benchmarks
- the case study sentence that SoluLab's published BuildFlow showcase uses sample project names

**Risk for the owner to accept:** without the labels, a visitor may read Meridian Build's figures (AED 3.2M erosion, IPC-08 and so on) as a real customer's results. Mitigations:
- Keep "Meridian Build" out of ads and sales claims.
- Replace the screens with captures from a real or consenting customer once available.
- Restore a short caption if legal review asks for it.
