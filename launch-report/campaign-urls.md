# Campaign URL master list

Generated 2026-12-14 by `launch-report/campaign-urls.py`. Base URL in this document: `https://datum.solulab.com/construction/` (pass another base as the first argument to regenerate).

## How to build a campaign link

1. Pick the landing URL below.
2. Add UTMs: `utm_source` (linkedin, google, email, whatsapp, event), `utm_medium` (paid_social, cpc, email, referral), `utm_campaign` (`datum_construction_<audience>_<region>_<yyyymm>`), optionally `utm_content` for the creative.
3. The site keeps the UTMs, contractor type, role, challenge and region for the whole visit and passes them to the booking form with the page the visitor booked from.

Query links are the primary format: they work on any domain or sub-path. Short paths are redirects in `vercel.json`: they were tested against a local emulation of those rules, not on Vercel. On a sub-path such as `/construction/`, the parent project must forward them (see `outstanding-dependencies.md`).

Result: **38 of 38 landing URLs passed** and **35 of 35 short-path redirects passed** in local Playwright tests (Chromium, Dubai timezone, UTMs added to every URL).


## Region

| Audience / purpose | Landing URL | Short path | Expected on landing | Test |
|---|---|---|---|---|
| Homepage, GCC view | `https://datum.solulab.com/construction/index.html?region=gcc` | `/gcc` | region view gcc | PASS (HTTP 200; 3 booking links carry UTMs) |
| Homepage, US view | `https://datum.solulab.com/construction/index.html?region=us` | `/us` | region view us | PASS (HTTP 200; 3 booking links carry UTMs) |

## Contractor type

| Audience / purpose | Landing URL | Short path | Expected on landing | Test |
|---|---|---|---|---|
| General contractors (GCC) | `https://datum.solulab.com/construction/solutions.html?segment=general-contractors&region=gcc` | `/solutions/general-contractors?region=gcc` | only the general-contractors panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |
| General contractors (US) | `https://datum.solulab.com/construction/solutions.html?segment=general-contractors&region=us` | `/solutions/general-contractors?region=us` | only the general-contractors panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |
| MEP contractors (GCC) | `https://datum.solulab.com/construction/solutions.html?segment=mep&region=gcc` | `/solutions/mep?region=gcc` | only the mep panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |
| MEP contractors (US) | `https://datum.solulab.com/construction/solutions.html?segment=mep&region=us` | `/solutions/mep?region=us` | only the mep panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |
| Fit-out contractors (GCC) | `https://datum.solulab.com/construction/solutions.html?segment=fit-out&region=gcc` | `/solutions/fit-out?region=gcc` | only the fit-out panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |
| Fit-out contractors (US) | `https://datum.solulab.com/construction/solutions.html?segment=fit-out&region=us` | `/solutions/fit-out?region=us` | only the fit-out panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |
| Infrastructure contractors (GCC) | `https://datum.solulab.com/construction/solutions.html?segment=infrastructure&region=gcc` | `/solutions/infrastructure?region=gcc` | only the infrastructure panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |
| Infrastructure contractors (US) | `https://datum.solulab.com/construction/solutions.html?segment=infrastructure&region=us` | `/solutions/infrastructure?region=us` | only the infrastructure panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |
| EPC contractors (GCC) | `https://datum.solulab.com/construction/solutions.html?segment=epc&region=gcc` | `/solutions/epc?region=gcc` | only the epc panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |
| EPC contractors (US) | `https://datum.solulab.com/construction/solutions.html?segment=epc&region=us` | `/solutions/epc?region=us` | only the epc panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |
| Specialty contractors (GCC) | `https://datum.solulab.com/construction/solutions.html?segment=specialty&region=gcc` | `/solutions/specialty?region=gcc` | only the specialty panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |
| Specialty contractors (US) | `https://datum.solulab.com/construction/solutions.html?segment=specialty&region=us` | `/solutions/specialty?region=us` | only the specialty panel shown; booking links carry segment | PASS (HTTP 200; 10 booking links carry UTMs; segment on all visible booking links) |

## Role

| Audience / purpose | Landing URL | Short path | Expected on landing | Test |
|---|---|---|---|---|
| Directors / CEO | `https://datum.solulab.com/construction/solutions.html?role=director` | `/roles/ceo` | role workspace tab "dir" open | PASS (HTTP 200; 10 booking links carry UTMs) |
| Project managers | `https://datum.solulab.com/construction/solutions.html?role=project-manager` | `/roles/project-director` | role workspace tab "pm" open | PASS (HTTP 200; 10 booking links carry UTMs) |
| Commercial / QS | `https://datum.solulab.com/construction/solutions.html?role=commercial` | `/roles/commercial` | role workspace tab "qs" open | PASS (HTTP 200; 10 booking links carry UTMs) |
| Procurement | `https://datum.solulab.com/construction/solutions.html?role=procurement` | `/roles/procurement` | role workspace tab "proc" open | PASS (HTTP 200; 10 booking links carry UTMs) |
| Finance / CFO | `https://datum.solulab.com/construction/solutions.html?role=finance` | `/roles/cfo` | role workspace tab "fin" open | PASS (HTTP 200; 10 booking links carry UTMs) |
| Site engineers | `https://datum.solulab.com/construction/solutions.html?role=site` | `/roles/site` | role workspace tab "site" open | PASS (HTTP 200; 10 booking links carry UTMs) |

## Challenge

| Audience / purpose | Landing URL | Short path | Expected on landing | Test |
|---|---|---|---|---|
| Margin erosion | `https://datum.solulab.com/construction/solutions.html?challenge=margin` | `/challenge/margin` | challenge "margin" highlighted | PASS (HTTP 200; 10 booking links carry UTMs) |
| Site delays | `https://datum.solulab.com/construction/solutions.html?challenge=delays` | `/challenge/delays` | challenge "delays" highlighted | PASS (HTTP 200; 10 booking links carry UTMs) |
| Slow cash | `https://datum.solulab.com/construction/solutions.html?challenge=cash` | `/challenge/cash` | challenge "cash" highlighted | PASS (HTTP 200; 10 booking links carry UTMs) |

## Use case

| Audience / purpose | Landing URL | Short path | Expected on landing | Test |
|---|---|---|---|---|
| Margin forecasting | `https://datum.solulab.com/construction/construction-erp-use-cases.html?uc=margin-forecasting` | `/use-cases/margin-forecasting` | use case margin-forecasting opened and highlighted | PASS (HTTP 200; 4 booking links carry UTMs) |
| Procurement and material control | `https://datum.solulab.com/construction/construction-erp-use-cases.html?uc=material-planning` | `/use-cases/material-planning` | use case material-planning opened and highlighted | PASS (HTTP 200; 4 booking links carry UTMs) |
| Site delay prevention | `https://datum.solulab.com/construction/construction-erp-use-cases.html?uc=delivery-tracking` | `/use-cases/delivery-tracking` | use case delivery-tracking opened and highlighted | PASS (HTTP 200; 4 booking links carry UTMs) |
| Variation tracking | `https://datum.solulab.com/construction/construction-erp-use-cases.html?uc=variation-tracking` | `/use-cases/variation-tracking` | use case variation-tracking opened and highlighted | PASS (HTTP 200; 4 booking links carry UTMs) |
| Progress billing and collections | `https://datum.solulab.com/construction/construction-erp-use-cases.html?uc=progress-billing` | `/use-cases/progress-billing` | use case progress-billing opened and highlighted | PASS (HTTP 200; 4 booking links carry UTMs) |
| AI invoice reconciliation | `https://datum.solulab.com/construction/construction-erp-use-cases.html?uc=invoice-reconciliation` | `/use-cases/invoice-reconciliation` | use case invoice-reconciliation opened and highlighted | PASS (HTTP 200; 4 booking links carry UTMs) |

## Tool

| Audience / purpose | Landing URL | Short path | Expected on landing | Test |
|---|---|---|---|---|
| Interactive product tour | `https://datum.solulab.com/construction/interactive-demo.html` | `/tour` | tour opens on the command view | PASS (HTTP 200; 3 booking links carry UTMs) |
| Product tour, CFO view | `https://datum.solulab.com/construction/interactive-demo.html?role=cfo` |  | tour opens on the cash view | PASS (HTTP 200; 3 booking links carry UTMs) |
| Product tour, US / procurement | `https://datum.solulab.com/construction/interactive-demo.html?region=us&role=procurement` |  | tour opens on the procurement view | PASS (HTTP 200; 3 booking links carry UTMs) |
| ROI calculator | `https://datum.solulab.com/construction/roi-calculator.html` | `/roi` | page loads (roi) | PASS (HTTP 200; 3 booking links carry UTMs) |
| Readiness assessment | `https://datum.solulab.com/construction/readiness-assessment.html` | `/assessment` | page loads (assessment) | PASS (HTTP 200; 3 booking links carry UTMs) |
| Product walkthrough video | `https://datum.solulab.com/construction/product-demo.html` | `/walkthrough` | page loads (video) | PASS (HTTP 200; 4 booking links carry UTMs) |

## Content

| Audience / purpose | Landing URL | Short path | Expected on landing | Test |
|---|---|---|---|---|
| Brochure (PDF) | `https://datum.solulab.com/construction/construction-erp-brochure.pdf` | `/brochure` | PDF download | PASS (HTTP 200 application/pdf) |

## Conversion

| Audience / purpose | Landing URL | Short path | Expected on landing | Test |
|---|---|---|---|---|
| Book a Demo | `https://datum.solulab.com/construction/book-a-demo.html` | `/demo` | page loads (book) | PASS (HTTP 200; 4 booking links carry UTMs) |
| Book a Demo, MEP / GCC prefilled | `https://datum.solulab.com/construction/book-a-demo.html?segment=mep&region=gcc` |  | form prefilled: mep, GCC | PASS (HTTP 200; 4 booking links carry UTMs) |

## Short-path redirect test (local emulation of vercel.json)

| Short path + test UTM | Status | Location | Result |
|---|---|---|---|
| `/gcc?utm_source=test` | 307 | `/index.html?region=gcc&utm_source=test` | PASS |
| `/us?utm_source=test` | 307 | `/index.html?region=us&utm_source=test` | PASS |
| `/solutions/general-contractors?region=gcc&utm_source=test` | 307 | `/solutions.html?segment=general-contractors&region=gcc&utm_source=test` | PASS |
| `/solutions/general-contractors?region=us&utm_source=test` | 307 | `/solutions.html?segment=general-contractors&region=us&utm_source=test` | PASS |
| `/solutions/mep?region=gcc&utm_source=test` | 307 | `/solutions.html?segment=mep&region=gcc&utm_source=test` | PASS |
| `/solutions/mep?region=us&utm_source=test` | 307 | `/solutions.html?segment=mep&region=us&utm_source=test` | PASS |
| `/solutions/fit-out?region=gcc&utm_source=test` | 307 | `/solutions.html?segment=fit-out&region=gcc&utm_source=test` | PASS |
| `/solutions/fit-out?region=us&utm_source=test` | 307 | `/solutions.html?segment=fit-out&region=us&utm_source=test` | PASS |
| `/solutions/infrastructure?region=gcc&utm_source=test` | 307 | `/solutions.html?segment=infrastructure&region=gcc&utm_source=test` | PASS |
| `/solutions/infrastructure?region=us&utm_source=test` | 307 | `/solutions.html?segment=infrastructure&region=us&utm_source=test` | PASS |
| `/solutions/epc?region=gcc&utm_source=test` | 307 | `/solutions.html?segment=epc&region=gcc&utm_source=test` | PASS |
| `/solutions/epc?region=us&utm_source=test` | 307 | `/solutions.html?segment=epc&region=us&utm_source=test` | PASS |
| `/solutions/specialty?region=gcc&utm_source=test` | 307 | `/solutions.html?segment=specialty&region=gcc&utm_source=test` | PASS |
| `/solutions/specialty?region=us&utm_source=test` | 307 | `/solutions.html?segment=specialty&region=us&utm_source=test` | PASS |
| `/roles/ceo?utm_source=test` | 307 | `/solutions.html?role=director&utm_source=test` | PASS |
| `/roles/project-director?utm_source=test` | 307 | `/solutions.html?role=project-manager&utm_source=test` | PASS |
| `/roles/commercial?utm_source=test` | 307 | `/solutions.html?role=commercial&utm_source=test` | PASS |
| `/roles/procurement?utm_source=test` | 307 | `/solutions.html?role=procurement&utm_source=test` | PASS |
| `/roles/cfo?utm_source=test` | 307 | `/solutions.html?role=finance&utm_source=test` | PASS |
| `/roles/site?utm_source=test` | 307 | `/solutions.html?role=site&utm_source=test` | PASS |
| `/challenge/margin?utm_source=test` | 307 | `/solutions.html?challenge=margin&utm_source=test` | PASS |
| `/challenge/delays?utm_source=test` | 307 | `/solutions.html?challenge=delays&utm_source=test` | PASS |
| `/challenge/cash?utm_source=test` | 307 | `/solutions.html?challenge=cash&utm_source=test` | PASS |
| `/use-cases/margin-forecasting?utm_source=test` | 307 | `/construction-erp-use-cases.html?uc=margin-forecasting&utm_source=test` | PASS |
| `/use-cases/material-planning?utm_source=test` | 307 | `/construction-erp-use-cases.html?uc=material-planning&utm_source=test` | PASS |
| `/use-cases/delivery-tracking?utm_source=test` | 307 | `/construction-erp-use-cases.html?uc=delivery-tracking&utm_source=test` | PASS |
| `/use-cases/variation-tracking?utm_source=test` | 307 | `/construction-erp-use-cases.html?uc=variation-tracking&utm_source=test` | PASS |
| `/use-cases/progress-billing?utm_source=test` | 307 | `/construction-erp-use-cases.html?uc=progress-billing&utm_source=test` | PASS |
| `/use-cases/invoice-reconciliation?utm_source=test` | 307 | `/construction-erp-use-cases.html?uc=invoice-reconciliation&utm_source=test` | PASS |
| `/tour?utm_source=test` | 307 | `/interactive-demo.html?utm_source=test` | PASS |
| `/roi?utm_source=test` | 307 | `/roi-calculator.html?utm_source=test` | PASS |
| `/assessment?utm_source=test` | 307 | `/readiness-assessment.html?utm_source=test` | PASS |
| `/walkthrough?utm_source=test` | 307 | `/product-demo.html?utm_source=test` | PASS |
| `/brochure?utm_source=test` | 307 | `/construction-erp-brochure.pdf?utm_source=test` | PASS |
| `/demo?utm_source=test` | 307 | `/book-a-demo.html?utm_source=test` | PASS |

## All 20 use case links

Every library card has its own link: `https://datum.solulab.com/construction/construction-erp-use-cases.html?uc=<slug>` (or `?uc=01` to `?uc=20`). Slugs: tender-estimation, project-budgeting, commitment-tracking, margin-forecasting, variation-tracking, purchase-requisition, quote-comparison, delivery-tracking, material-planning, multi-site-inventory, invoice-reconciliation, daily-site-reporting, labour-allocation, equipment-utilization, subcontractor-certification, document-control, progress-billing, retention-receivables, cash-flow-forecasting, portfolio-dashboards.
