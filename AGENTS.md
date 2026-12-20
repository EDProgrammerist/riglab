# AGENTS.md — RigLab Engineering Instructions

## Repository purpose

RigLab is an interactive, diagram-first educational web application that explains gaming PC components, how they communicate, and how a PC is assembled. It aims for polished technical storytelling inspired by Designed to Scale, but all UI, artwork, content, branding and implementation must be original. The MVP is implemented. Consult docs/reference-analysis.md for measured evidence and keep reference captures out of published assets. Verify both states of interactive diagrams with keyboard and reduced motion.

## Scope and required reading

Before any change, read:
1. `plan.md` — milestones, task boundaries, verification gates, out-of-scope items.
2. `design.md` — product behavior, responsive layout, visual language, accessibility, lessons and labs.
3. `tech-stack.md` — selected architecture, shared data/state contracts, test and deployment approach.

Follow user requests and applicable higher-level instructions. If documents conflict on product behavior, prefer the design spec; for implementation interfaces, prefer the architecture contract; when an explicit new user requirement changes scope, update all affected documents before implementation. Do not silently widen scope or claim unfinished features are complete.

## Working method

- Inspect the actual repository, scripts and status first. The docs describe a proposed structure; do not assume referenced files already exist.
- Work in small vertical slices following the plan. Write focused tests for pure logic and interactive behaviors first; prove the failing assertion for new logic where feasible, then implement, run tests, and review the diff.
- Preserve unrelated files and user work. Do not reset, overwrite, delete, or commit changes not relevant to the task. Commit only if the user requests it or the project's established workflow authorizes it.
- Choose straightforward typed solutions over new dependencies. Explain and document material architectural changes. Check official docs for the chosen package and version before introducing unfamiliar APIs.
- Avoid speculative abstraction and unfinished placeholder routes. Do not create accounts, deploy remotely, publish content, or alter third-party services without user authorization.
- Only use task delegation if the user or applicable instructions authorize it.
- Finish the requested slice, update relevant checklist tasks honestly, report decisions, verification results and any gaps. Never claim a test ran if it did not.

## Code standards

- React, strict TypeScript, Vite, Tailwind/CSS variables, Motion, and original SVG visuals. npm + committed lockfile, supported LTS Node as set during scaffolding.
- Keep functions focused, names descriptive, and shared types single-sourced. Use PascalCase for components/types, camelCase for variables/functions, kebab-case for content IDs and URL slugs.
- Prefer explicit typed return values for public pure contracts. Treat parsed JSON, user-selected data, and URL parameters as untrusted. Narrow unknown data and handle partial/invalid state.
- No `any`, unjustified type assertions, `@ts-ignore`, unsafe HTML injection, eval/dynamic code evaluation, inline secrets, or indiscriminate try/catch. An external-library boundary can use a minimal justified adapter with tests.
- No hidden global player state, duplicate progress stores, or animation callbacks as the business-state source of truth. Playback uses a reducer and one cleanup-managed timeout. Labs use local inputs and pure functions.
- Keep content separate from presentation. Scene components receive the variant/description/reduced-motion contract. Reuse small primitives such as part frames, labels and flow arrows; avoid an oversized universal component or one huge SVG file for the whole course.
- Keep markup semantic and accessible. Use native buttons/links and labeled controls. Add useful comments for non-obvious invariants, not restatements of code.
- Remove debug code and dead routes. Do not swallow errors silently; show appropriate recovery information when relevant.

## Product and design rules

- Preserve the calm technical-notebook identity, original diagrams and responsive lesson workbench. Do not reproduce another website's exact UI, artwork or code.
- Follow semantic tokens for both themes; no ad hoc palette per page. Use color plus labels, icons or shapes.
- Make the active lesson step visually and textually unambiguous. Controls must work for previous/next, play/pause, replay, manual seek, and explicit completion. No auto-play on route entry; no auto-completion. Final step stops playback.
- The stage teaches the concept: show the change described in the step, avoid ornamental elements, keep labels uncluttered. Do not substitute stock photography or generic diagrams for the requested hardware explanation.
- Support reduced motion, keyboard navigation, visible focus, accessible names, skip link, usable mobile drawer, and semantic text equivalents. Do not hijack keys when focus is not in playback scope.
- Verify 360px, 768px, 1024px and 1440px layouts plus light/dark/themes. Fix unintentional overlap, clipping, contrast failures, dead controls and unexpected horizontal page scrolling before delivery.
- No invented FPS, temperatures, prices, benchmarks, hardware support or performance promises. Airflow simulator is conceptual. Compatibility lab checks only modeled attributes and uses fictional parts; unknown data must remain unknown.
- Educational claims require credible primary sources with reviewed date and claim mapping. Physical assembly/electrical safety instructions require manufacturer-specific verification; never encourage opening the power supply. Label diagrams that simplify real hardware.
- Keep artwork and font license/provenance in `docs/artwork-provenance.md`. Do not lift third-party website assets, logos, illustrations or course copy.

## Test and verification expectations

Use the repository's actual scripts after scaffolding; planned baseline:

```bash
npm ci
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
npm run test:e2e
```

Run relevant targeted tests while developing, then applicable full checks before reporting a finished milestone. Browser-test at least one full lesson, keyboard shortcuts and reduced motion, last-step completion and reload, deep links / invalid route, both labs including missing data, and theme changes. Test storage parsing and disabled storage. Use accessibility checks plus manual keyboard/visual review; automation alone does not prove accessibility. Inspect real rendered pages and diagram states (including the smallest supported viewport); fix observed issues.

Tests should assert user behavior and typed model invariants, not incidental class names or implementation details. Use deterministic timer mocks, local fixture data and test isolation; avoid depending on live hardware services. Add regressions for each bug fix. Report actual command statuses and limitations.

## Ready to ship

A slice is complete only when it matches the approved scope and design, its checks pass or any inability to run is disclosed, source and artwork claims are reviewed as required, and behavior is verified in the relevant rendered UI. No known critical functional/accessibility regressions, exposed secrets, or unlicensed assets. Update plan checkboxes only for verified work.
