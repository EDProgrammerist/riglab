# RigLab MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Use subagents only when authorized. Do not start implementation until the human has reviewed the proposal.

**Goal:** Ship a polished, responsive, diagram-first interactive course that teaches how a gaming PC works and how its parts fit together.

**Architecture:** Client-side React SPA with typed lesson records, an independently tested step-player reducer, original SVG scenes, two isolated lab models and versioned local progress. Semantic design tokens and small reusable components provide visual consistency without a backend or a 3D runtime.

**Tech Stack:** React, strict TypeScript, Vite, React Router, Tailwind CSS, Motion, SVG, Zustand, Vitest, React Testing Library, Playwright, GitHub Actions and Vercel.

**Spec:** [design.md](./design.md) and [tech-stack.md](./tech-stack.md); follow [AGENTS.md](./AGENTS.md).

**Status:** MVP verified locally. Hosted preview and publication require approval.

## Global constraints

- Eight complete lessons, each with 4–7 meaningful steps.
- Two working labs: component compatibility and conceptual airflow.
- English content, local progress, light/dark/system theme; no authentication, backend, shopping, live benchmark data or 3D in v1.
- Original RigLab visual identity and illustrations; do not reproduce the reference's exact UI or assets. The stage should be the focal point.
- No autoplay on lesson entry; manual navigation pauses; Replay resets to the first step and stays paused; final step stops playback; explicit completion required.
- Use local versioned storage `riglab:v1`. Invalid, unavailable, or malformed storage cannot block learning.
- Target checks at 360px, 768px, 1024px, and 1440px; reduced motion and keyboard-accessible controls; light/dark parity.
- Fictional compatibility fixtures and scoped rule statuses; no real-world compatibility guarantee. Airflow lab must permanently identify itself as conceptual with no temperature claims.
- Verify technical claims against reliable primary sources before publication; review physical assembly and electrical precautions with manufacturer documentation.
- Use verified stable compatible dependencies from official documentation during scaffolding; commit one lockfile. No speculative libraries.
- Future work is included only in the roadmap, not partially working production routes.

## Review focus (failure modes to test)

| Risk | Required owning task / regression |
| --- | --- |
| Rapid manual seeking or navigation while playback timer is active | Task 3: timer cleanup, pause/final state, route switching |
| Local storage malformed, disabled, duplicate IDs, or unknown lesson IDs | Task 4: safe persistence tests and reload E2E |
| Compatibility rules with absent fields or selections falsely report pass | Task 7: unknown/not-selected, scoped summary and reset tests |
| Narrow viewport or reduced-motion settings hide meaning or controls | Tasks 1, 5, 9: mobile, keyboard, contrast, scene text equivalent |
| Unverified technical claims, speculative thermal values, or copied artwork | Tasks 5, 6, 8, 9: source & provenance review and no fictional benchmarks |

## 1. Scope and success criteria

**User story:** I can open RigLab, visually understand major PC components, step through a meaningful process, test basic compatibility/airflow concepts, and later return to see my completed lessons.

| Deliverable | Acceptance |
| --- | --- |
| App shell | Working course/lab links, direct URLs, responsive course rail, useful unknown-route recovery |
| Visual lesson engine | Play/pause, replay, previous/next, named step selection and final completion, keyboard access |
| Course | Eight fact-reviewed lessons; original, annotated and changing scenes; working next navigation |
| Labs | Two functioning, clearly scoped interactive tools; not-selected, unknown, invalid and reset behavior |
| Local progress | Completion and theme persisted without backend; safe failures |
| Quality | Typecheck, lint, formatting, unit/integration and E2E pass; responsive visual inspection and source review |
| Release | Static build verified; deploy only after user authorizes destination |

### Not in MVP

Real product/price catalog, automatic buying recommendations, login and cloud progress, public leaderboard, live benchmark calculator, full thermal simulation, multiplayer, elaborate gamification, a real electrical/cabling simulator, or full 3D drag-and-drop assembly.

## 2. Release curriculum

Order by Foundations → Components → Build & Cooling. Each lesson gets an exact slug and a meaningful set of steps; their variant keys use the same slugs as labels below and are declared in the scene registry. Estimated times are educational reading estimates, not fixed playback times. Durations per step are 1000–30000ms, adjustable during content review.

| # | Chapter / ID | Lesson | Scene variants in order |
| --- | --- | --- | --- |
| 1 | Foundations / `pc-anatomy` | Inside a gaming PC | `meet-system`, `find-board`, `compute`, `keep-data-close`, `supply-cool`, `review` |
| 2 | Foundations / `cpu-basics` | How a CPU works | `cpu-package`, `fetch-decode`, `execute`, `cores-threads`, `cache`, `review` |
| 3 | Foundations / `gpu-frame` | How a game renders a frame | `game-state`, `cpu-work`, `gpu-work`, `frame-buffer`, `display`, `review` |
| 4 | Components / `motherboard` | Motherboard and compatibility | `board-map`, `cpu-socket`, `memory-slots`, `expansion`, `storage`, `review` |
| 5 | Components / `memory-storage` | Memory vs storage | `storage`, `load-to-ram`, `access`, `save`, `review` |
| 6 | Components / `power-supply` | How power reaches components | `power-source`, `psu`, `power-paths`, `capacity`, `review` |
| 7 | Build & Cooling / `airflow` | How a PC stays cool | `heat`, `intake`, `heatsink`, `exhaust`, `review` |
| 8 | Build & Cooling / `assemble-pc` | Assemble the system (conceptual) | `prepare`, `board-parts`, `case-mount`, `gpu-storage`, `connections`, `preflight`, `review` |

Teach graphics flow with explicitly simplified relationships, not a promise that all engines/hardware have identical execution paths. Assembly focuses on order, identification and matching documentation rather than universal instructions for hardware-specific connectors.

## 3. Implementation tasks

Every task must end in a coherent testable change. Use the paths and type contracts in tech-stack.md. Start with an approved spec; update the documents together if a real implementation constraint forces a material change. Commits are optional unless the user authorizes them.

### Task 1 — Foundation and design system

**Files:** Create `package.json`, lockfile, `.nvmrc`, Vite/TypeScript/ESLint/Prettier config, `index.html`, `src/main.tsx`, `src/app/{App,routes,AppShell}.tsx`, `src/styles/globals.css`, `src/components/ui/{Button,Status}.tsx`, `tests/integration/app-shell.test.tsx`, `README.md`.

**Consumes:** Design tokens, information architecture and responsive constraints.  
**Produces:** Router/AppShell, common UI, CSS variables, scripts and test setup.

- [x] Scaffold React + TypeScript with Vite and the selected Node/npm versions. Install runtime/dev packages from current verified stable compatible releases; commit the lockfile when authorized.
- [x] Establish scripts exactly as named in tech-stack.md; configure non-watch test mode, jsdom, React Testing Library and Playwright configuration.
- [x] Add tests `app_has_landmarks_and_skip_link` (main and nav present, skip link targets main) and `unknown_path_is_recoverable` (not-found message + real link to course), verify failure before adding those features.
- [x] Implement app shell and router. Add semantic tokens from design.md, theme CSS, typography, focus states, and simple native button/status components. During development link only implemented routes; unimplemented paths use normal recovery.
- [x] Run `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test`, `npm run build`. Verify shell at 360px and 1440px in browser; fix overflow and accessibility failures. Expected: pass and visually usable shell.

### Task 2 — Typed content and curriculum navigation

**Files:** Create `src/content/{types,chapters,index,validate}.ts`, `src/content/lessons/*.ts`, `src/components/navigation/CourseRail.tsx`, `src/features/course/LearnPage.tsx`, `src/visuals/{types,sceneRegistry}.ts`, `tests/unit/content.test.ts`, `tests/integration/course-navigation.test.tsx`.

**Consumes:** AppShell/router; data contract from tech-stack.md.  
**Produces:** `Lesson`, `LessonStep`, `SourceRef`, `SceneKey`, `getLesson(id)`, `getNextLesson(id)`, `validateLessons(lessons,supportedVariants)`, ordered chapters/lesson IDs, LearnPage.

- [x] Create test fixtures with eight records and the specified variant keys. Write failing tests: `catalog_unique_valid_ids` expects empty validation errors for valid fixtures; `catalog_rejects_duplicate_missing_and_invalid_steps` expects descriptive errors for duplicate lesson/step IDs, empty strings, unregistered variants, durations 999 or 30001, and insufficient step count; `catalog_rejects_unknown_chapter_and_non_https_source` expects errors.
- [x] Implement contracts and validation, ordered catalog, and scene variant registry metadata. Populate actual lesson records from the curriculum, writing original explanations, text alternatives, durations, and source references. Draft content is not ready to publish until Tasks 5–6 verify it; keep unreviewed lessons out of release.
- [x] Write tests `ordered_next_lesson` (pc-anatomy → cpu-basics, assemble-pc → undefined), `unknown_lesson_returns_undefined`, `lesson_deep_link_and_active_navigation` (current title and aria-current), and `invalid_lesson_has_return_link`. Implement route-aware LearnPage and responsive collapsible curriculum groups.
- [x] Build and verify all lesson IDs resolve; drawer focus returns to opener on close. Run content/navigation tests and full typecheck. Expected: pass; no fake buttons/links in delivered routes.

### Task 3 — Deterministic lesson player

**Files:** Create `src/features/player/{playerReducer,usePlayback,LessonPlayer,PlayerControls}.ts[x]`, `src/features/course/LessonNotebook.tsx`, `tests/unit/player-reducer.test.ts`, `tests/integration/player.test.tsx`; modify LearnPage.

**Consumes:** Lesson/step contracts and route IDs.  
**Produces:** `reducePlayer(state, action, stepCount): PlayerState`; `usePlayback(lesson)`; controls, current-step text, named steps rail, stable scene slot.

- [x] Write reducer tests for initial paused state; NEXT from 0 → 1; PREVIOUS at 0 → 0; GOTO(-1) → 0 and GOTO(99) → last; GOTO(NaN) and fractional index ignored; manual navigation pauses; REPLAY/RESET → index 0 and paused; PLAY at final stays paused; TICK while paused does not change state; TICK reaching last stops; zero count returns safe initial state.
- [x] Implement pure reducer matching the exact state/action types in tech-stack.md, passing the tests.
- [x] Write fake-timer integration tests: `play_advances_once_per_duration`; `pause_or_seek_cancels_old_timer`; `hidden_document_pauses`; `route_change_cleans_timer_and_resets`; `last_step_stops_without_marking_complete`; `unmount_cleans_timer`. Implement effect-managed scheduling and listener cleanup.
- [x] Build accessible playback region and notebook. Current explanation, labels and stage props are derived from selected step. Use named step buttons with aria-current, native controls, disabled Previous/Next where appropriate, and scope keyboard shortcuts as design specifies. Use reduced-motion preference; no autoplay on entry.
- [x] Add user-event tests for keyboard, direct step click, Play/Pause, Replay, controls at both ends and no shortcut hijack in input. Run unit/integration tests; verify in browser with representative lesson. Expected: all pass, no stuck timer or stale descriptions.

### Task 4 — Local progress and themes

**Files:** Create `src/stores/{storage,progressStore}.ts`, `src/features/course/CompletionAction.tsx`, `tests/unit/storage.test.ts`, `tests/integration/progress.test.tsx`; update AppShell, CourseRail, LearnPage, globals.css.

**Consumes:** Catalog, current step index and theme tokens.  
**Produces:** Versioned SavedProgress store; `markComplete(id)`, `resetProgress()`, `setTheme(theme)`; progress indicators.

- [x] Write storage tests: defaults for missing/corrupt JSON, unknown version, invalid theme, wrong value types, deduplication and filtering unknown IDs; storage read exceptions and quota write failures do not throw. Use `riglab:v1`, containing only version, completedLessonIds and theme.
- [x] Implement guarded storage and Zustand store. Preserve validated existing state, update cross-route UI, derive progress from unique valid completed IDs and total catalog size.
- [x] Test `final_step_requires_explicit_completion` (0/8 until click; click marks 1/8); `completion_idempotent` (repeat click not double counted); `completed_survives_reload`; `reset_requires_confirmation`; `theme_system_follows_os_and_explicit_overrides`. Implement completion button/next link, progress summary, reset confirmation, and light/dark/system control.
- [x] Run tests, typecheck, and browser reload/theme checks including simulated disabled storage. Expected: complete behavior works in current session even without persistence.

### Task 5 — Illustration system and flagship anatomy lesson

**Files:** Create `src/visuals/SceneStage.tsx`, focused primitives in `src/visuals/primitives/`, `src/visuals/scenes/PcAnatomyScene.tsx`, `docs/artwork-provenance.md`, `tests/integration/scene-stage.test.tsx`; update registry and lesson record (pc-anatomy).

**Consumes:** SceneProps, named variant keys, steps and design tokens.  
**Produces:** SceneStage uses original SVG with variant-specific component/flow layers; typed registry resolves component by scene key; explicit error fallback.

- [x] Write tests for scene registry resolving pc-anatomy and recognized variant, unsupported key/variant showing readable fallback, SVG accessible title/description matching current step, and scene text updating on manual navigation.
- [x] Implement stable 960×600 SVG stage with the 36-unit safe margin, original board/CPU/GPU/RAM/PSU/storage/cooling illustrations, callouts, part labels and optional legend. Keep interactive controls outside SVG.
- [x] Implement all six anatomy variants from curriculum. Verify each shows the described hardware or relationship; do not merely switch an unrelated highlight. Use Motion sparingly; honor reduced motion and stage fit. Pause decorative looping effects while hidden or paused.
- [x] Verify technical claims with primary sources and record URLs, review dates and claim support. Record artwork/font provenance. Adjust any inaccurate diagram before marking the lesson release-ready.
- [x] Run tests. Inspect every anatomy step at 360/768/1024/1440px and both themes; ensure text equivalents and readable labels; fix collisions, overflow, or unclear focus states. Expected: one fully polished end-to-end lesson.

### Task 6 — Complete the remaining seven lesson experiences

**Files:** Create focused scenes in `src/visuals/scenes/` named `CpuBasicsScene.tsx`, `GpuFrameScene.tsx`, `MotherboardScene.tsx`, `MemoryStorageScene.tsx`, `PowerSupplyScene.tsx`, `AirflowScene.tsx`, `AssemblePcScene.tsx`; update corresponding content, registry, provenance; add `tests/unit/scene-registry.test.ts` and `tests/integration/lesson-content.test.tsx`.

**Consumes:** Player, original illustration primitives and variant keys.  
**Produces:** All eight lessons complete, fact-reviewed and independently accessible.

- [x] Test each of the seven new scene keys resolves every declared variant; step title/description changes appropriately; unknown variants fail safely. Add catalog test expecting 8 ordered unique lessons, 4–7 steps each, nonempty reviewed source refs and takeaways.
- [x] Implement CPU, GPU and motherboard scenes. Use instruction/data movement, simplified frame pipeline and socket/slot labels only where those relationships are conceptually correct.
- [x] Implement memory/storage and PSU scenes. Explain roles and conceptual data/power paths without unverified numbers or universal connector claims.
- [x] Implement airflow and conceptual assembly scenes. Use distinct airflow direction and component placement views for specific steps; do not present fictional thermal estimates or unreviewed electrical instructions.
- [x] Fact-check each lesson's statements and illustration details against appropriate primary sources; attach source refs and review dates. Use manufacturer docs for exact assembly/safety instructions; otherwise keep content conceptual. Review artwork provenance and label simplifications.
- [x] Run tests and production build; manually step through each lesson at desktop and phone sizes, with at least one reduced-motion check per scene. Fix rendering defects. Expected: all course lessons accessible, accurate and polished; no incomplete-release placeholders.

### Task 7 — Compatibility lab

**Files:** Create `src/features/labs/LabsPage.tsx`, `src/features/labs/compatibility/{CompatibilityLab.tsx,catalog.ts,evaluateCompatibility.ts}`, `tests/unit/compatibility.test.ts`, `tests/integration/compatibility-lab.test.tsx`; update routing.

**Consumes:** Fictional part and rule contracts from tech-stack.md; shared diagram/UI components.  
**Produces:** `evaluateCompatibility(selection): readonly RuleResult[]`, `/labs`, `/labs/compatibility`.

- [x] Unit tests: CPU-A/Board-A/Memory-5 → compatible, compatible; CPU-B/Board-A/Memory-4 → incompatible, incompatible; missing CPU/board/memory selection → applicable not-selected; Board-U with selected CPU/memory → unknown, unknown. Add cases where only one rule fails and unknown cannot override a known mismatch.
- [x] Implement pure rules over fictional catalog exactly as scoped. Result explains each rule; overall summary distinguishes mismatch, insufficient information and modeled checks pass, never general compatibility.
- [x] Add UI tests for selecting each part, changing a selection, clear/reset and status text (not solely color). Build accessible selects plus schematic highlighting the CPU–socket and RAM–slot relationships, known limitations and persistent fictional-parts notice.
- [x] Run tests/browser at mobile and desktop. Expected: correct immediate outcomes and explanations, no shopping data or unsupported hardware claims.

### Task 8 — Airflow lab

**Files:** Create `src/features/labs/airflow/{AirflowLab.tsx,airflowModel.ts}`, shared case illustration if useful, `tests/unit/airflow.test.ts`, `tests/integration/airflow-lab.test.tsx`; update LabsPage/routes.

**Consumes:** `FanState`, visual case primitives; design disclaimer.  
**Produces:** `getActiveFlows(state): readonly FlowId[]`, `/labs/airflow`.

- [x] Write unit tests: all true gives ordered front-intake/top-exhaust/rear-exhaust; all false gives empty; each single enabled fan produces exactly its own flow ID.
- [x] Implement pure model and default state all enabled. Add accessible toggle UI, reset, direction arrows, labeled states and static notice “Conceptual airflow only — not a thermal or fluid simulation.”
- [x] Test toggling and reset by user-event, absence of disabled-flow arrows, keyboard controls, visible legend, and reduced-motion mode. Verify no actual temperature/FPS metrics are shown.
- [x] Run tests and responsive/visual review in browser. Expected: two usable labs from the Labs index, both fully functional without network services.

### Task 9 — Release hardening, QA and deployment readiness

**Files:** Create `tests/e2e/course.spec.ts`, `tests/e2e/labs.spec.ts`, `tests/e2e/accessibility.spec.ts`, `.github/workflows/ci.yml`, `vercel.json`; finish README and provenance docs.

**Consumes:** All previous features, source reviews and tested contracts.  
**Produces:** Verified static production build and operational release instructions.

- [x] E2E: open direct lesson URL, navigate to next lesson using mouse and keyboard, play/pause/seek, stop at final step, explicitly complete, reload and verify progress, use reset/theme, invalid URL recovery, mobile drawer focus restoration, labs status/reset and deep links. Include simulated broken storage and reduced-motion cases.
- [x] Run axe-based checks on main lesson route, labs and mobile drawer; manually test keyboard navigation, focus, readable diagrams and drawer. Verify contrast and text scaling, light/dark/system themes, 360/768/1024/1440px layouts and every lesson's longest labels. Fix critical findings.
- [x] Build with route-level code splitting and check actual initial-route JS gzip bytes against ≤200 KiB target (excluding fonts); document measurement method. Review visual performance using representative mobile/desktop conditions. Record LCP/INP/CLS targets and actual available lab data without claiming field metrics.
- [x] Verify all production static assets served, direct refresh of lesson/lab URLs works through SPA rewrite, and unknown routes show recovery UI. Do not rewrite missing assets into HTML unexpectedly. Use local production preview and authorized hosted preview for deployment-specific routing verification.
- [x] CI runs npm ci, typecheck, lint, format:check, unit/integration tests, build and E2E with documented browser dependencies. Verify clean install from lockfile.
- [x] Audit eight lesson source references/claim mappings, original artwork licenses, no exposed secrets, no copied proprietary assets, no placeholder routes, no misleading simulation outputs.
- [x] Update README with install/run/test/build commands, route map, content authoring workflow, assumptions, limitations and deployment instructions. Prepare Vercel static deployment (build command `npm run build`, output `dist`); obtain user approval before actual repository connection or publishing.
- [x] On release candidate, record commit/diff (if user requests commits), exact verification results and outstanding issues. Mark checklist items done only after verification. Expected: repeatable release-ready build; only publish once explicitly authorized.

### Task 10 — Reference-inspired visual redesign

- [x] Verify the three-column lesson layout, compact phone controls, local search, illustrated stage, timeline and shared lab styling with browser comparisons and the full suite.

### Task 11 — Research and implementation follow-up

- [x] Verify project skills and browser tooling in docs/skills.md.
- [x] Measure the public reference and document evidence, design systems and limitations.
- [x] Reconcile specifications and scope with the existing application.
- [x] Implement the exploded assembly comparison and verify both states, responsive rendering, keyboard, reduced motion and the full release suite.

### Task 12 — Course illustration and motion pass

- [x] Compare opening layouts and all eight lesson sequences, refine shared hardware drawings and step motion, verify keyboard, zoom, reduced motion and responsive layouts, and run release checks.

### Task 13 — Guided camera and zoom

- [x] Measure reference motion, direct all eight lessons, animate manual zoom and fit, and verify interruptibility, keyboard panning, reduced motion and responsive framing.

### Task 14 — Phone and tablet workbench

- [x] Compare touch layouts, improve diagram labels, controls and navigation, share zoom and fit with both labs, and verify the eight lessons and labs on phone and tablet.

### Task 15 — Playback feedback

- [x] Verify the countdown, active step progress, pause, seek and explicit course completion.

### Task 16 — Immediate diagram playback and resume

- [x] Verify fresh Play, paused frames and resumed timing across all eight lessons in Playwright.

## 4. Development milestones and dependencies

These are planning estimates for one developer working part-time; not promises. Illustration complexity, fact verification, browser QA and feedback cycles can increase them.

| Milestone | Tasks | Approximate effort | Gate |
| --- | --- | --- | --- |
| Foundation | 1–2 | 3–5 focused days | Typed, navigable shell |
| Player vertical slice | 3–5 | 5–8 focused days | One fully polished lesson |
| Course expansion | 6 | 7–12 focused days | Eight reviewed lessons |
| Interactive labs | 7–8 | 3–5 focused days | Two correct, working labs |
| Release | 9 | 3–5 focused days | Quality gates and verified build |

Begin with anatomy, not all artwork at once. Validate the design direction and interaction model with a complete lesson before expanding the course. Estimated total ~21–35 focused days; smaller or larger scope changes the estimate.

Dependency order: foundation → content → playback → persistence → anatomy visual slice → remaining lessons → labs → release. Labs can be moved earlier only if the compatible shared UI and model contracts already exist.

## 5. Future roadmap (after MVP validation)

| Chapter | Potential topics |
| --- | --- |
| Foundations | Workloads, form factors, hardware communication |
| Processor | Scheduling, cache hierarchy, clocks, platform limits |
| Graphics | Resolution, VRAM, rendering, frame pacing |
| Motherboard | BIOS/UEFI, chipsets, lanes, firmware support |
| Memory & Storage | Channels, latency, caching, interfaces |
| Power & Cooling | PSU ratings, fan curves, cooler types |
| Compatibility | Reviewed real hardware data, clearance and power checks |
| Performance | Bottlenecks, controlled comparison and measured benchmark sources |
| Assembly | Manufacturer-specific guided builds, verified cable identification |
| Troubleshooting | Boot, memory detection, symptoms, diagnostics |

Consider cheat sheets, budget-neutral sample blueprints, quizzes, and additional challenges once enough reviewed content exists. A 30–40 lesson library, real parts catalog, real-world compatibility engine or Three.js assembly simulator require a separate spec and staged rollout. Source data and benchmark licensing must be addressed before any real parts features.

## 6. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Original illustration effort grows faster than lesson writing | Create reusable shapes and validate one complete lesson first |
| Incorrect or oversimplified hardware explanations | Source mapping, technical review and visible schematic caveats |
| Timer or scene state drifts from explanations | Pure deterministic reducer and single effect-managed timer |
| Poor mobile readability | Stage plus text equivalent, touch-sized controls and breakpoint QA |
| Bloated assets | SVG primitives, route splitting, measured bundle budget |
| Scope creep | Separate future real parts/3D modules from v1; no placeholder nav |
| Name conflict | Check RigLab working name and identity before public launch |

## 7. Final acceptance checklist

- [x] All eight lessons exist, have 4–7 steps, and are reviewed.
- [x] All lesson animations and controls function, including pause, direct seek, replay, and reduced motion.
- [x] Completion is explicit, persistent and idempotent; theme and broken storage handled gracefully.
- [x] Two real labs show accurate scoped states, missing data, reset and caveats.
- [x] Original visuals; all required sources, licenses and provenance documented.
- [x] Responsive screenshots and manual keyboard checks reviewed; no unintended overlaps, clipping or dead controls.
- [x] Typecheck, lint, format:check, tests, build and E2E pass from committed dependency lockfile.
- [x] README/run instructions verified; Vercel preview routing tested if approved; no unapproved deployment.
