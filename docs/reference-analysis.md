# Public UI study · 20 December 2026

[Designed to Scale](https://designed-to-scale.vercel.app/) opens directly into an interactive lesson. The first frame centers a single laptop over a fading diagonal grid. The second adds a destination and a link. The notebook changes while the course stays in place. RigLab can teach physical relationships by separating a few aligned parts inside its existing stage.

## Evidence ledger

Chromium 160 via Playwright, fresh context at 1440×900. Inspect getBoundingClientRect for painted sizes and getComputedStyle for CSS values. Press ArrowRight, inspect document.getAnimations after 60–90 ms, then inspect the viewBox again after 1.2 seconds. Resize to 1024, 768 and 360×800. In a fresh context toggle the theme button and repeat with reduced motion.

Local research captures are excluded from distribution pending permission from the creator. Reproduce in docs/reference/screenshots using the sequence above.

- [Desktop](reference/screenshots/desktop.png) and [phone](reference/screenshots/mobile.png) support [layout](component-architecture.md), [type](typography.md) and [tokens](design-tokens.md).
- [Transition](reference/screenshots/step.png) at about 350 ms and [settled](reference/screenshots/settled.png) support [motion](animation-system.md) and [geometry](illustration-system.md).
- [Explicit dark mode](reference/screenshots/dark.png) confirms a separate palette.

## Confidence

DOM, CSSOM and timing samples are observations of the opening lesson. Repeated icon markup suggests shared primitives. The public [resource inventory](asset-inventory.md) does not establish framework, authoring tool, component boundaries, state store, caching policy or animation package. Loading UI under slow connections, other lessons and scroll triggers remain unverified. Keep the existing client architecture.
