# GEOWIN engineering agent instructions

## Workflow
- OpenCode is the preferred implementation agent. Central Command coordinates tasks through GitHub issues and reviews pull requests.
- Read the issue acceptance criteria, README.md and CHANGELOG.md before modifying code. Inspect only the relevant files first; expand scope only when needed.
- Work on a task-specific branch from current main and submit a pull request. Do not merge or deploy without maintainer approval.
- Keep changes scoped; preserve existing design, mobile behavior, SEO metadata, accessibility and localized pages.
- Update CHANGELOG.md under Unreleased in the same pull request.
- Never expose secrets or personal/client data; this repository is public. Do not invent testimonials, customer outcomes or other evidence.
- Do not change prices, company claims, credentials, CI permissions or deployment settings without explicit maintainer approval.

## Quality gates: maximum quality, proportionate testing
Quality is not traded for speed. Choose the highest applicable risk tier before implementation. Escalate when the actual changes affect more than the planned scope.

| Tier | Examples | Minimum evidence |
| --- | --- | --- |
| Q1 | Documentation or copy only, no markup/behavior changes | Review the complete diff, verify facts against current sources, run git diff --check, check changed links/anchors where applicable. |
| Q2 | Small HTML/CSS changes | Q1 plus markup/ID checks as applicable; inspect the affected UI at desktop and mobile widths and check overflow, contrast, focus/keyboard behavior and relevant breakpoints. |
| Q3 | New sections, components, forms or interactive behavior | Q2 plus applicable syntax/markup validation, critical user-flow tests, browser console checks, responsive layout evidence and targeted regression tests. For public-facing sections verify CTA destinations, accessibility and relevant SEO metadata. |
| Q4 | Security, data handling, deployment, site-wide or architecture changes | Q3 plus explicit maintainer authorization, threat/failure-mode review, comprehensive regression and compatibility testing, recovery/rollback plan and independent review. |

- Every task: validate scope and whitespace; review the full diff; report exact checks, outcomes and limitations. For changed JavaScript run node --check and test the affected behavior. Test semantic correctness, not only syntax.
- Reuse existing tools and test scripts. Prefer a reliable local HTTP server and browser inspection over repeated file-URL screenshot attempts. Collect usable evidence once, then reuse it for review. Do not add dependencies without a clear need and permission.
- For failures, diagnose the cause and switch methods rather than repeating equivalent commands. If required validation cannot be completed, stop or mark the PR blocked for human review. Never claim an unrun check passed. No release while a required check fails or remains unresolved.
- AutoPR is a handoff, not quality approval. The bridge verifies scope and basic mechanical checks; reviewers must examine functional evidence, regression risks and actual changes before merge.

## Efficient parallel work
- Central Command may assign independent tasks to parallel agents only when isolated worktrees, authorized execution capacity and non-overlapping implementation paths are available. Never run two agents in the same worktree or edit the same branch concurrently.
- Treat shared files (including styles.css, script.js and CHANGELOG.md) as coordination points. If tasks overlap or depend on each other, serialize implementation/integration or explicitly coordinate a reviewed reconciliation. Do not silently overwrite another task's changes.
- Parallelize read-only research and reviews separately from implementation where helpful. Keep model/tool use bounded; avoid redundant tests, but never omit required checks for speed.
- Existing local bridge is single-worker unless a separately reviewed and tested concurrency upgrade is installed. Do not assume multiple workers are operational.
- Before merge, compare against current main; resolve conflicts, rerun affected tests and ensure changelog entries from other tasks survive. Maintainer approval remains mandatory.

## Handoff
Include the issue number, quality tier, branch, PR link when available, summary, affected files, exact test commands/results, evidence, remaining risks, blockers and any required human action. Never claim success for unverified work.
