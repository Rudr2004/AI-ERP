# Analytics verification report

Generated 2026-12-14 by `launch-report/analytics-check.py` against `http://127.0.0.1:8731/` (Chromium, Playwright). GA4 and Clarity IDs are **not configured yet**, so this verifies what the site emits into `dataLayer` and when it would load analytics. It does not verify receipt in GA4, Clarity or a CRM.

**Result: 21 of 21 checks passed.**

## Checks

| Check | Result | Detail |
|---|---|---|
| page_context + campaign_landing on campaign URL | PASS |  |
| contractor, role and challenge selection tracked | PASS | context_select, contractor_select, context_select, role_select, context_select, challenge_select |
| campaign_landing not repeated on internal navigation | PASS |  |
| video start and progress tracked | PASS | video_progress, video_start |
| demo usage tracked (start, view, action, outcome) | PASS | demo_action, demo_outcome, demo_start, demo_view, page_context |
| demo_start counted once | PASS | 1 |
| ROI usage, completion and report tracked | PASS | page_context, roi_completed, roi_report, roi_used |
| assessment start and completion tracked | PASS | assessment_answer, assessment_complete, assessment_start, page_context |
| use case view and brochure download tracked | PASS | brochure_download, page_context, use_case_expand, use_case_view |
| booking view, start and consultation request tracked | PASS | booking_start, booking_view, consultation_request_submitted, page_context |
| no meeting_booked without a real calendar booking | PASS |  |
| campaign attribution on every event (47 events) | PASS |  |
| chosen contractor type carried on later events | PASS |  |
| no personal data (name, email) in any event | PASS |  |
| internal traffic flag on debug events | PASS |  |
| no request to GA4/Clarity/form endpoints without IDs and consent | PASS |  |
| automated browser without debug: no events recorded | PASS |  |
| consent banner shown when GA4 is configured | PASS |  |
| GA4 not loaded before consent | PASS |  |
| decline is remembered, GA4 still not loaded | PASS |  |
| GA4 requested only after accepting | PASS | https://www.googletagmanager.com/gtag/js?id=G-TEST000000 |

## Events recorded on the test journey

Journey: campaign landing on a contractor URL, solutions selection, homepage video, product tour outcome, ROI calculation and CSV report, full readiness assessment, use case and brochure download, booking form (submission mocked).

| Event | Count |
|---|---|
| `assessment_answer` | 10 |
| `assessment_complete` | 1 |
| `assessment_start` | 1 |
| `booking_start` | 1 |
| `booking_view` | 1 |
| `brochure_download` | 1 |
| `campaign_landing` | 1 |
| `challenge_select` | 1 |
| `consultation_request_submitted` | 1 |
| `context_select` | 3 |
| `contractor_select` | 1 |
| `demo_action` | 3 |
| `demo_outcome` | 1 |
| `demo_start` | 1 |
| `demo_view` | 1 |
| `page_context` | 9 |
| `roi_completed` | 1 |
| `roi_report` | 1 |
| `roi_used` | 1 |
| `role_select` | 1 |
| `use_case_expand` | 1 |
| `use_case_view` | 1 |
| `video_progress` | 3 |
| `video_start` | 1 |

## Event dictionary

| Event | When | Key parameters |
|---|---|---|
| page_context | every page view (once) | page, attribution |
| campaign_landing | first page of a visit with UTMs (once per campaign) | landing_hash |
| contractor_select / role_select / challenge_select | selector on Solutions | value |
| context_select | any remembered context change (segment, role, challenge, region) | context, value |
| region_select | footer region switch | value |
| video_start / video_progress / video_complete | homepage intro, product walkthrough | video, percent |
| demo_start / demo_view / demo_action / demo_outcome / demo_tour_* / demo_personalise / demo_complete | interactive product tour | view, action, outcome |
| roi_used / roi_completed / roi_mode / roi_currency / roi_report | ROI calculator | scenario, mode, currency, format |
| assessment_start / assessment_answer / assessment_complete / assessment_report / assessment_restart | readiness assessment | q, v, score |
| use_case_view / use_case_expand / use_case_share / use_case_filter | use case library | use_case, filter |
| brochure_download | any brochure link | label |
| cta_click | any Book a Demo link | cta, label |
| booking_view / booking_start / booking_abandon / booking_error / booking_duplicate | booking page | from |
| consultation_request_submitted | request sent (no calendar booking) | from, region |
| meeting_booked | only when the calendar confirms an appointment | from, region |

Every event carries `page` plus, when present, `utm_source/medium/campaign/content/term`, `landing`, `segment`, `role`, `challenge` and `region`. No names, emails or phone numbers are sent. Milestones (`page_context`, `campaign_landing`, `demo_start`, `demo_complete`, `assessment_start/complete`, `roi_used/completed`, `video_start/complete`, `booking_start`, `meeting_booked`, `consultation_request_submitted`) count once per page view.

## Privacy and bot safeguards

- GA4 and Clarity load only after the visitor accepts the consent banner; the banner only appears once an ID is configured. Decline is remembered.
- Automated browsers (`navigator.webdriver`), known crawlers and link scanners (Proofpoint, Mimecast, Barracuda, LinkedIn and Facebook preview bots) send no events.
- Internal visits: open any page once with `?internal=1` to tag that browser as internal (`traffic_type=internal`); `?internal=0` clears it.
- QA: `?datum_debug=1` records events in `window.datumEvents` and the console for that tab and tags them internal.

## To finish (external)

1. Set `ga4Id` (and optionally `clarityId`) in `assets/config.js`.
2. In GA4: mark `consultation_request_submitted` and `meeting_booked` as key events; register custom dimensions for segment, role, challenge, region, landing; add an internal-traffic data filter on `traffic_type=internal`.
3. Connect the calendar tool and CRM so `meeting_booked` and CRM records carry the same UTMs (the booking form already sends them with each request).
4. Re-run this script and a GA4 DebugView session on the deployed site.
