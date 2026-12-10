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
- Hardened the free AI snapshot enquiry submission in `script.js`: stricter ordinary website/domain validation (valid HTTP(S) URLs and bare domains accepted; unsupported schemes, credentials, whitespace and malformed hostnames rejected with the existing localized errors and focus behaviour), a bounded 15-second `AbortController` timeout, a guard against simultaneous duplicate submissions, and form reset only on provider-confirmed success. Provider/HTTP failures keep entered values and the existing manual mail-app fallback; malformed 2xx, timeout, offline and network failures are treated as uncertain delivery with no automatic retry, using the new uncertain-delivery copy only where it is available in the page language and otherwise falling back to the existing localized failure message pending translations in the localized pages.

## Baseline — 2026-12-10

Initial inventory of the existing repository (not a release date):
- Static HTML, CSS and JavaScript consultancy website with GEO/SEO service and pricing information.
- English, Traditional Chinese, Thai, Indonesian and Vietnamese home pages.
- GEO guides, structured data, sitemap, robots.txt and llms.txt.
- Vercel deployment configuration.
