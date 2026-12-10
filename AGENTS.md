# GEOWIN engineering agent instructions

## Workflow
- OpenCode is the preferred implementation agent. Central Command coordinates tasks through GitHub issues and reviews pull requests.
- Read the issue acceptance criteria, README.md and CHANGELOG.md before modifying code.
- Work on a task-specific branch and submit a pull request. Do not merge or deploy without maintainer approval.
- Keep changes scoped; preserve existing design, mobile behavior, SEO metadata, accessibility and localized pages.
- Test changed behavior and report exact commands, results, limitations and affected files.
- Update CHANGELOG.md under Unreleased in the same pull request.
- Never expose secrets or personal/client data; this repository is public. Do not invent testimonials, customer outcomes or other evidence.
- Do not change prices, company claims, credentials, CI permissions or deployment settings without explicit maintainer approval.

## Handoff
Include the issue number, branch, PR link, summary, test evidence, remaining risks and any required human action. Never claim success for unverified work.
