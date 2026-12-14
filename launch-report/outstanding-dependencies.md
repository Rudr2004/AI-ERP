# Outstanding external dependencies

These items cannot be finished inside the codebase. Each one needs a decision, an account, an asset or access from SoluLab.

The site works without any of them:
- Booking falls back to the request form.
- Analytics stays off until an ID is added.
- Unconfirmed claims are labelled or left out.

Settings live in `assets/config.js` unless stated otherwise. After changing CSS, JS or config, bump the `?v=` numbers.

## 1. Accounts and IDs

| # | Dependency | What to provide | Where it goes | Blocks |
|---|---|---|---|---|
| 1 | Live booking calendar | Calendly, HubSpot Meetings, Cal.com, Microsoft Bookings or a Google booking page URL | `bookingCalendarUrl` | Req 3 live slot booking. The form fallback works today |
| 2 | GA4 measurement ID | `G-XXXXXXX` | `ga4Id` | Req 22 production data. Events are already wired and verified with `?datum_debug=1` |
| 3 | Behaviour analytics | Microsoft Clarity project ID (form fields are masked) | `clarityId` | Req 22 heatmaps and recordings |
| 4 | CRM | HubSpot or Salesforce form endpoint or portal/form ID, and owner routing rules | `assets/book.js` submit handler (today it posts to Web3Forms at line ~118). Add a CRM post next to it | Req 22 CRM attribution. Every request already carries UTM, segment, role, challenge, region and landing page |
| 5 | Web3Forms key owned by scaling@solulab.com | New access key (the current key is the earlier test one) | `web3formsKey` in `assets/config.js` (and `WEB3FORMS_ACCESS_KEY` in `script.js` for the older forms) | Leads reaching the sales inbox (see DEPLOY.md) |
| 6 | Authorised test accounts | A test calendar and a CRM sandbox | n/a | Real end-to-end booking/CRM evidence. Only mocked submissions were run (see booking-crm-test-evidence.md) |

## 2. Domain and hosting (req 21)

1. **DNS:** create `datum.solulab.com`, either as a CNAME to Vercel or as a path on the solulab.com stack.
2. **Subpath:** to serve the site at `https://datum.solulab.com/construction/`, the parent project needs a rewrite. Example parent `vercel.json`:
   ```json
   { "rewrites": [
       { "source": "/construction", "destination": "/construction/" },
       { "source": "/construction/:path*", "destination": "https://<this-project>.vercel.app/:path*" } ] }
   ```
   Send `/construction` (no slash) to `/construction/` with a redirect, so relative links resolve.
3. **Short campaign paths:** the 42 short paths in this project's `vercel.json` (`/tour`, `/roles/cfo`, …) are relative to this project's root. Behind the rewrite above they work as `/construction/tour` etc., because the rewrite forwards the path. Their `destination` values are relative (`/interactive-demo.html?...`). Under a subpath they must either be prefixed with `/construction`, or the parent must forward them. Test them on the preview domain first.
4. **Query strings:** Vercel merges the incoming query (UTMs) into redirect destinations. This was emulated locally (35/35 pass). Confirm it once on the real preview deployment.
5. **Old domain → new domain:** deliberately **not** enabled, because it would break the current site before the new domain exists. Once `datum.solulab.com/construction/` is live, add this to the **old** project's `vercel.json`:
   ```json
   { "redirects": [
       { "source": "/:path*", "has": [{ "type": "host", "value": "<old-host>.vercel.app" }],
         "destination": "https://datum.solulab.com/construction/:path*", "permanent": true } ] }
   ```
   Vercel keeps the query string, so UTMs survive.
6. **Base URL:** if the final URL differs, run `python -I launch-report/set-base-url.py https://final/url/`. It rewrites the canonical, og:url, sitemap.xml, robots.txt, the 404 base and `siteBase`. Then rebuild the brochure with `python -I launch-report/brochure/build-brochure.py https://final/url/` so its links match.
7. Submit `sitemap.xml` in Google Search Console after launch.

## 3. Content and proof (reqs 6, 9, 10, 19)

| # | Item | Status |
|---|---|---|
| 7 | Customer logos | Only publicly provable names are kept (KEC International via the published SoluLab case study). Other logos need written permission. See customer-logo-and-case-study-checklist.md |
| 8 | DATUM-branded product video and real product screenshots | The current video and screens use demo data (Meridian Build). A recording from the live DATUM build would replace the hero mock |
| 9 | ISO 27001 / SOC 2 / CMMI evidence | Security page wording is unchanged pending proof. See claims matrix §6 |
| 10 | Approval of security commitments (hosting regions, encryption, backup/RPO-RTO, SSO, audit trail retention) | Claims matrix §6 and req 19 |
| 11 | Validation of pricing ranges | Pricing page ranges are unchanged. The brochure names no amounts |
| 12 | Source for the Gartner statistic (if it is reused) | Not used on the pages. Needs a citation before reuse |
| 13 | Confirmation of the "Available as standard" connector list | Claims matrix §11 |
| 14 | Confirmation of US features (AIA pay applications, WIP schedules, certified payroll, US sales tax) | The US view swaps terminology and currency only and says the features are not yet confirmed |
| 15 | Approval of ROI default assumptions | Shown as illustrative scenarios |

## 4. Deployment (req 25)

Nothing was pushed or deployed from this machine. The owner validates at http://127.0.0.1:8731 and then pushes. After the deploy:
- record the commit SHA and Vercel deployment ID
- rerun `launch-report/qa-suite.py <live-url>` and `launch-report/lighthouse/run-lighthouse.py <live-url>` against production
