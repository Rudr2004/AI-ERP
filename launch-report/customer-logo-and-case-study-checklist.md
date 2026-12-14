# DATUM Construction: customer logo and case study approval checklist

Internal document. Not deployed (excluded in `.vercelignore`).

Evidence was gathered from public sources on 14 December 2026. "Public proof" means a SoluLab-owned page or a review platform that names the company as a SoluLab client. Marketing or leadership should mark each row **Approve**, **Change** or **Remove** before go-live. Anything not approved stays off the site.

## 1. Construction company logos (previously in the homepage "Trusted by" strip)

| Company | Public proof of a SoluLab relationship? | Evidence | Action taken | Needs |
|---|---|---|---|---|
| Harkins Builders | None found (solulab.com, case studies, Clutch reviews, web search) | – | **Removed** | Re-add only with a signed relationship and written logo permission |
| JRM Construction Management | None found | – | **Removed** | As above |
| Al Bawani | None found | – | **Removed** | As above |
| Clune Construction | None found. Public record says it signed with a different construction ERP (CMiC, 2016 announcement on cmicglobal.com) | cmicglobal.com/cmic-signs-clune-construction-company-as-new-customer | **Removed**: showing it next to DATUM implies it uses DATUM | Do not re-add without written permission |
| GINCO General Contracting | None found | – | **Removed** | As above |
| Shawmut Design and Construction | None found. Public sources say it adopted CMiC ERP (2018) | appsruntheworld.com customer database | **Removed** | Do not re-add without written permission |

Logo files were deleted from `assets/logos/clients/`.

## 2. SoluLab corporate client logos (kept, labelled as SoluLab clients)

All seven appear in the client logo strip on https://www.solulab.com/. The site now labels the strip "SoluLab clients" and adds: "Clients of SoluLab, the company that builds and delivers DATUM, across software and AI projects. Not DATUM customer references."

| Logo | Source | Case study? | Needs |
|---|---|---|---|
| Mercedes-Benz | solulab.com homepage logo strip | Not found on case-study page 1 | Confirm logo permission |
| Goldman Sachs | solulab.com homepage logo strip | Not found on case-study page 1 | Confirm logo permission |
| Georgia Tech | solulab.com homepage logo strip | Not found on case-study page 1 | Confirm logo permission |
| ZebPay | solulab.com homepage logo strip | Not found on case-study page 1 | Confirm logo permission |
| KEC International | solulab.com homepage logo strip | **Yes**: KEC TrackPlanner | Confirm logo permission |
| Citrix | solulab.com homepage logo strip | Not found on case-study page 1 | Confirm logo permission |
| University of Cambridge | solulab.com homepage logo strip | Not found on case-study page 1 | Confirm logo permission. Note: on solulab.com this image's alt text wrongly reads "citrix" |

Target in the brief is six to eight relevant, approved logos. There are currently **no approved construction-industry logos**. KEC (railway electrification EPC) is the only construction-adjacent client with a public case study.

## 3. Corporate statistics

| Claim on site | solulab.com today | Status |
|---|---|---|
| 11+ years building enterprise software and AI | "11 Years of experience" | Matches |
| 250+ engineers (footer chip changed from "250+ experts") | "250+ Staff Members"; FAQ: "Our 250+ engineers work from offices in the USA, Canada, Australia, and India" | Matches |
| 500+ clients | "500 Happy Clients" | Matches |
| 4.9/5 on Clutch | Clutch profile shows "Overall Review Rating 4.9 (56)", 34 of them verified reviews | Matches. The review count was removed from the site because solulab.com says 55 and Clutch says 56; the number goes stale. The rating now links to https://clutch.co/profile/solulab on the homepage, the case studies page and every footer |

The homepage stats strip now states: "SoluLab company track record across all software and AI projects, not DATUM-specific results."

## 4. Case studies

| Project | What the published SoluLab page says | How the site now presents it | Needs |
|---|---|---|---|
| **KEC TrackPlanner** (KEC International, railway electrification) | Client deployment. Metrics listed under "Results achieved": 40% faster block-hour readiness, 90% material-matching accuracy, zero double-booked labour, 93% live track visibility, 98% offline support, 30% vendor coordination efficiency. Measurement method not stated. | **Primary customer story**: first on the case studies page and the homepage, tagged "Featured customer story · client deployment". Metrics shown exactly as published with "Results as published by SoluLab". Described as a SoluLab field platform whose patterns are reused in DATUM, not as a DATUM deployment. | Internal approval to feature KEC as the primary story; KEC logo permission; internal evidence for the six metrics; a named, approved testimonial |
| **BuildFlow** | "Solution showcase with sample data". No client named, no results published, "the live system for any client is private". | Tagged "Solution showcase · sample data" everywhere. No longer "Featured case study". Text states it uses sample data, names no client and is not a DATUM customer deployment. Links read "View the BuildFlow showcase". | Confirm if a real client implementation exists; only then re-position |
| **AI invoice reconciliation** (confidential enterprise finance team) | All figures are "validation criteria agreed with the client, not production measurements". | Tagged "Validation targets, not results" (case studies) and "validation targets" (homepage). Every figure carries "(target)". Client noted as not a construction company. | Update only if production results are published |

**Testimonials.** The only testimonial on the site is the KEC quote "SoluLab helped us turn scattered field operations into one smooth, coordinated system." The published case study gives no name or title, so the site attributes it only to "Client feedback as published, without attribution". No other testimonials are shown, and none were added.

**Screenshots.** No genuine screenshots of the KEC, BuildFlow or invoice systems are available in the repository. Supply approved screenshots to add them.
