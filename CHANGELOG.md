# Changelog

Notable changes to the GeoWin Consultancy website are recorded here. Use dated entries and Added, Changed, Fixed, and Removed headings. Keep unreleased work under Unreleased until merged and deployed. Do not record unverified release dates or customer outcomes.

## [Unreleased]

### Added
- Established this changelog to track website and documentation changes.
- Added AGENTS.md with OpenCode task handoff, review and testing conventions; the read-only local bridge smoke test passed in issue #1 and the documentation AutoPR smoke test passed in issue #4. This does not claim deployment or full functional verification.
- Singapore lion head symbol beside the copyright line in the footer on all pages.
- Free AI visibility snapshot preview on the English homepage, between Services and Pricing, showing five buyer questions, two AI platforms and a one-page screenshot summary with an “Illustrative example — not client results” layout and a link to `#contact`.
- Integrated the reviewed changes from PRs #3, #5 and #7 as a single unreleased release candidate. This integration is unreleased and does not claim deployment.

### Changed
- Footer aligned to the left edge of the screen, with less top and bottom padding, the copyright and privacy lines in a right-aligned column beside the logo on desktop.

### Fixed
- Corrected README.md pricing currency statement from US dollars to Singapore dollars (SGD), matching the pricing in index.html and llms.txt.
- The “Six quick checks” snapshot CTA is now actually hidden and out of the tab order until a check is ticked, and hidden again when every check is cleared, instead of being visible on load (QA finding D1).
- The header no longer overflows or clips the snapshot CTA at 320px viewport widths; the logo, language menu and CTA stay usable (QA finding D2).
- Hardened the free AI snapshot enquiry submission in `script.js` (correcting PR #18 and superseding PR #21; neither earlier candidate should be merged additionally): stricter ordinary website/domain validation (valid HTTP(S) URLs and bare domains accepted; unsupported schemes, credentials, whitespace and malformed hostnames rejected with the existing localized errors and focus behaviour), a bounded 15-second `AbortController` timeout covering the response body read, and a guard against simultaneous duplicate submissions. The form is reset only on explicit provider-confirmed success (a successful HTTP response whose JSON object carries `success` as boolean true or the string `"true"` — the contract the existing code already relied on; FormSubmit's public AJAX documentation shows JSON examples but not a complete success/rejection schema, so this assumption is not formally guaranteed and anything ambiguous is treated conservatively as uncertain). Displayed success copy in all five languages says the request was accepted and preserves the existing commitment to email the snapshot within two working days, and no longer promises an automatic confirmation: FormSubmit's documentation states that `_autoresponse` does not work for AJAX submissions or forms with reCAPTCHA disabled, and this integration uses both, so the existing `_autoresponse` payload field is retained for compatibility but is not relied on or promised to users. An explicit provider rejection (`success` boolean false or `"false"`) is a definite failure. Malformed or interrupted bodies, null/array/missing/ambiguous success values, HTTP errors without an explicit rejection, network failure and timeout are all treated as uncertain delivery: entered values are kept, nothing is resent automatically, and users are told we could not confirm acceptance, without being told to treat a missing confirmation as proof of failure (no confirmation is promised by this AJAX integration). No mail app is opened automatically on any failure or uncertain outcome, and no status copy claims an email app opened; a definite failure instead offers an explicit, localized, user-activated email link for sending the request itself, while an uncertain outcome offers a distinct localized follow-up label and a user-activated follow-up email draft asking whether the previous enquiry arrived, rather than inviting a duplicate request. Success, failure and uncertain copy and the email action labels are resolved explicitly by page language (`en`, `zh-Hant`, `th`, `id`, `vi`) in shared `script.js`, without relying on the localized pages' existing `sent` or `failed` overrides, which promise an automatic confirmation or claim an email app opens automatically. Where `AbortController` or `fetch` is unavailable, no unbounded request is attempted and the submission fails safely as a definite failure with the same explicit email fallback. Translation limitation: the new success/failure/uncertain strings and action labels were written for this change following each page's existing phrasing and have not had native-speaker review; the localized pages' existing `sent` and `failed` override strings remain in the HTML but are no longer used for these outcomes, and no separately visible static confirmation promise was found on the localized pages.

## Baseline — 2026-12-10

Initial inventory of the existing repository (not a release date):
- Static HTML, CSS and JavaScript consultancy website with GEO/SEO service and pricing information.
- English, Traditional Chinese, Thai, Indonesian and Vietnamese home pages.
- GEO guides, structured data, sitemap, robots.txt and llms.txt.
- Vercel deployment configuration.
