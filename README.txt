SOLULAB CONSTRUCTION ERP V3 — REGENERATED PACKAGE

This is a fresh reconstruction of the previously described V3 package, based on the documented scope in the conversation. The earlier generated source files were not available to recover byte-for-byte, so this is not a binary-identical restoration. It contains eight linked HTML pages, shared CSS/JS, and a two-page PDF brochure.

FILES
- index.html — seven-fold campaign landing page and demo request form
- product-demo.html — video placeholder and three scenario tabs
- construction-erp-case-studies.html — three clearly labelled illustrative scenarios (not verified customer claims)
- roi-calculator.html — interactive illustrative ROI calculator
- capabilities.html — ten ERP capability areas and AI-assisted workflows
- interactive-demo.html — five-screen configurable static prototype
- readiness-assessment.html — ten-question maturity assessment
- construction-erp-use-cases.html — twenty use cases
- styles.css / script.js — shared responsive styling and vanilla JS
- construction-erp-brochure.pdf — downloadable brochure

DEMO FORM
The homepage form submits via fetch() to Web3Forms (https://api.web3forms.com/submit), which emails each request to sales@solulab.com. It includes required name/email/company validation, optional phone and company size, inline errors, work-email soft warning, dynamic subject with the company name, reply-to set to the visitor's email, clearly labelled email fields, a honeypot spam trap (botcheck), page URL, first-touch UTM session attribution, referrer and local submission timestamp. GA4, GTM and Meta events fire only after a successful response. LinkedIn conversion placeholder is commented in script.js.

IMPORTANT FORM SUBMISSION NOTE
Web3Forms needs a free access key tied to sales@solulab.com:
1. Go to https://web3forms.com, enter sales@solulab.com and request an access key. The key is emailed to that inbox (check spam).
2. Open script.js and replace YOUR_WEB3FORMS_ACCESS_KEY near the top with that key.
3. Send one real test from the hosted page (or http://localhost) and confirm it arrives in sales@solulab.com.
The access key is safe to keep in front-end code; it only allows sending to the email it was created for. Web3Forms is a third-party service; review its current terms and privacy handling before launch.

BEFORE PUBLIC LAUNCH
1. Add the Web3Forms access key to script.js and test delivery to sales@solulab.com.
2. Add approved SoluLab brand assets, official header/footer, logo and fonts if different from this preview.
3. Replace the demo video placeholder with the approved construction-specific video.
4. Replace illustrative scenarios and sample dashboard metrics with verified customer proof and product screenshots. Do not present hypothetical examples as actual client outcomes.
5. Connect approved calendar/CRM workflows if required; this package does not book meetings automatically.
6. Configure production URLs, privacy policy link, consent-aware analytics and UTM reporting.
7. Test all pages, mobile layouts, email delivery and tracking on staging.

The calculator, prototype and assessment run locally in the visitor's browser. No user assessment or calculator values are stored or transmitted by these tools.
