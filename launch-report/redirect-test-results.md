# Redirect and route test results

Run 2026-12-14 by `launch-report/redirect-check.py` against `http://127.0.0.1:8731/`. The local server emulates the `vercel.json` redirects (status code and query merge as Vercel documents). Rerun this script against the preview and production URLs after deploying.

No legacy routes were renamed or removed in this release. Every existing `.html` URL still serves the page, so old ads, emails and the current brochure keep working. Old-domain → new-domain redirects are not enabled yet (see outstanding-dependencies.md §2).

**Result: 65 of 65 checks passed.**

| Type | Request | Expected | Actual | Result |
|---|---|---|---|---|
| Legacy route | `/book-a-demo.html` | 200 | 200 | PASS |
| Legacy route | `/capabilities.html` | 200 | 200 | PASS |
| Legacy route | `/construction-erp-case-studies.html` | 200 | 200 | PASS |
| Legacy route | `/construction-erp-use-cases.html` | 200 | 200 | PASS |
| Legacy route | `/faq.html` | 200 | 200 | PASS |
| Legacy route | `/index.html` | 200 | 200 | PASS |
| Legacy route | `/integrations.html` | 200 | 200 | PASS |
| Legacy route | `/interactive-demo.html` | 200 | 200 | PASS |
| Legacy route | `/pricing.html` | 200 | 200 | PASS |
| Legacy route | `/product-demo.html` | 200 | 200 | PASS |
| Legacy route | `/readiness-assessment.html` | 200 | 200 | PASS |
| Legacy route | `/roi-calculator.html` | 200 | 200 | PASS |
| Legacy route | `/security.html` | 200 | 200 | PASS |
| Legacy route | `/solutions.html` | 200 | 200 | PASS |
| Legacy route | `/` | 200 | 200 | PASS |
| Legacy route | `/construction-erp-brochure.pdf` | 200 | 200 | PASS |
| Legacy route | `/sitemap.xml` | 200 | 200 | PASS |
| Legacy route | `/robots.txt` | 200 | 200 | PASS |
| Legacy route | `/assets/og-image.jpg` | 200 | 200 | PASS |
| Legacy route | `/styles.css` | 200 | 200 | PASS |
| Legacy route | `/script.js` | 200 | 200 | PASS |
| Short path | `/solutions/general-contractors?utm_…` | 307 → /solutions.html?segment=general-contractors + UTMs | 307 → /solutions.html?segment=general-contractors&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/solutions/mep?utm_…` | 307 → /solutions.html?segment=mep + UTMs | 307 → /solutions.html?segment=mep&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/solutions/fit-out?utm_…` | 307 → /solutions.html?segment=fit-out + UTMs | 307 → /solutions.html?segment=fit-out&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/solutions/infrastructure?utm_…` | 307 → /solutions.html?segment=infrastructure + UTMs | 307 → /solutions.html?segment=infrastructure&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/solutions/epc?utm_…` | 307 → /solutions.html?segment=epc + UTMs | 307 → /solutions.html?segment=epc&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/solutions/specialty?utm_…` | 307 → /solutions.html?segment=specialty + UTMs | 307 → /solutions.html?segment=specialty&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/gc?utm_…` | 307 → /solutions.html?segment=general-contractors + UTMs | 307 → /solutions.html?segment=general-contractors&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/for/director?utm_…` | 307 → /solutions.html?role=director + UTMs | 307 → /solutions.html?role=director&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/for/cfo?utm_…` | 307 → /solutions.html?role=finance + UTMs | 307 → /solutions.html?role=finance&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/for/project-manager?utm_…` | 307 → /solutions.html?role=project-manager + UTMs | 307 → /solutions.html?role=project-manager&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/for/commercial?utm_…` | 307 → /solutions.html?role=commercial + UTMs | 307 → /solutions.html?role=commercial&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/for/procurement?utm_…` | 307 → /solutions.html?role=procurement + UTMs | 307 → /solutions.html?role=procurement&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/for/site?utm_…` | 307 → /solutions.html?role=site + UTMs | 307 → /solutions.html?role=site&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/challenge/margin?utm_…` | 307 → /solutions.html?challenge=margin + UTMs | 307 → /solutions.html?challenge=margin&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/challenge/delays?utm_…` | 307 → /solutions.html?challenge=delays + UTMs | 307 → /solutions.html?challenge=delays&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/challenge/cash?utm_…` | 307 → /solutions.html?challenge=cash + UTMs | 307 → /solutions.html?challenge=cash&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/use-cases/margin-forecasting?utm_…` | 307 → /construction-erp-use-cases.html?uc=margin-forecasting + UTMs | 307 → /construction-erp-use-cases.html?uc=margin-forecasting&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/us?utm_…` | 307 → /index.html?region=us + UTMs | 307 → /index.html?region=us&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/gcc?utm_…` | 307 → /index.html?region=gcc + UTMs | 307 → /index.html?region=gcc&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/tour?utm_…` | 307 → /interactive-demo.html + UTMs | 307 → /interactive-demo.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/walkthrough?utm_…` | 307 → /product-demo.html + UTMs | 307 → /product-demo.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/demo?utm_…` | 307 → /book-a-demo.html + UTMs | 307 → /book-a-demo.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/book?utm_…` | 307 → /book-a-demo.html + UTMs | 307 → /book-a-demo.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/roi?utm_…` | 307 → /roi-calculator.html + UTMs | 307 → /roi-calculator.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/assessment?utm_…` | 307 → /readiness-assessment.html + UTMs | 307 → /readiness-assessment.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/brochure?utm_…` | 307 → /construction-erp-brochure.pdf + UTMs | 307 → /construction-erp-brochure.pdf?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/pricing?utm_…` | 307 → /pricing.html + UTMs | 307 → /pricing.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/security?utm_…` | 307 → /security.html + UTMs | 307 → /security.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/integrations?utm_…` | 307 → /integrations.html + UTMs | 307 → /integrations.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/faq?utm_…` | 307 → /faq.html + UTMs | 307 → /faq.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/case-studies?utm_…` | 307 → /construction-erp-case-studies.html + UTMs | 307 → /construction-erp-case-studies.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/use-cases?utm_…` | 307 → /construction-erp-use-cases.html + UTMs | 307 → /construction-erp-use-cases.html?utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/roles/ceo?utm_…` | 307 → /solutions.html?role=director + UTMs | 307 → /solutions.html?role=director&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/roles/director?utm_…` | 307 → /solutions.html?role=director + UTMs | 307 → /solutions.html?role=director&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/roles/cfo?utm_…` | 307 → /solutions.html?role=finance + UTMs | 307 → /solutions.html?role=finance&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/roles/finance?utm_…` | 307 → /solutions.html?role=finance + UTMs | 307 → /solutions.html?role=finance&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/roles/project-director?utm_…` | 307 → /solutions.html?role=project-manager + UTMs | 307 → /solutions.html?role=project-manager&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/roles/project-manager?utm_…` | 307 → /solutions.html?role=project-manager + UTMs | 307 → /solutions.html?role=project-manager&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/roles/commercial?utm_…` | 307 → /solutions.html?role=commercial + UTMs | 307 → /solutions.html?role=commercial&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/roles/qs?utm_…` | 307 → /solutions.html?role=commercial + UTMs | 307 → /solutions.html?role=commercial&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/roles/procurement?utm_…` | 307 → /solutions.html?role=procurement + UTMs | 307 → /solutions.html?role=procurement&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Short path | `/roles/site?utm_…` | 307 → /solutions.html?role=site + UTMs | 307 → /solutions.html?role=site&utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test | PASS |
| Not found | `/does-not-exist` | 404 (branded page) | 404 | PASS |
| Not found | `/old-page.html` | 404 (branded page) | 404 | PASS |
