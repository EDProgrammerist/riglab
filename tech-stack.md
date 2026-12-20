# RigLab — Technical Stack & Architecture

**Status:** Proposed v1 technical baseline. Local course search uses the typed catalog.

## 1. Stack decisions

| Layer | Choice | Why |
| --- | --- | --- |
| Language | TypeScript (strict mode) | Type-safe lesson, scene, and lab contracts |
| UI | React | Composable hardware illustrations and controls |
| Tooling | Vite | Lean client-side build; no server rendering requirement for v1 |
| Routing | React Router | Shareable lesson/lab URLs, browser navigation and not-found handling |
| CSS | Tailwind CSS + semantic CSS custom properties | Responsive three-column grid with shared paper and ink tokens |
| Artwork | Original React SVG components | Lightweight, crisp, state-driven technical diagrams |
| Motion | Motion for React, CSS, Web Animations | Reduced-motion preference, diagram animation and transition playback |
| State | React reducers/local state; Zustand for persistent cross-route preferences | Keep rapidly changing scene state local; small durable progress store |
| Content | Typed TypeScript lesson records | Compile-time validation and no raw HTML or remote CMS |
| Storage | Browser localStorage via guarded adapter | No sign-in, backend, or database needed |
| Unit/integration tests | Vitest + React Testing Library + user-event | Pure logic, UI interaction and regression testing |
| E2E | Playwright + axe-core integration | Browser flows, accessibility checks and responsive smoke tests |
| Quality | ESLint, TypeScript compiler, Prettier | Lint, formatting, and type checks |
| CI | GitHub Actions | Repeatable install, validation, tests and build |
| Deployment | Vercel static SPA | Simple preview and production builds with deep-link routing |

Use an active supported Node.js LTS version that satisfies Vite's published requirements, npm with one committed lockfile, and mutually compatible stable tool versions validated during scaffolding. Record the selected Node and actual package versions in `package.json`, `.nvmrc`, and `package-lock.json`. Do not assume a latest-version API before checking the relevant official docs. No unnecessary dependencies, no version numbers invented in a planning document.

## 2. Proposed repository

```text
riglab/
├── AGENTS.md
├── plan.md
├── design.md
├── tech-stack.md
├── README.md
├── package.json
├── package-lock.json
├── .nvmrc
├── .github/workflows/ci.yml
├── vercel.json
├── public/
│   └── fonts/                  # Licensed local files and notices
├── docs/
│   └── artwork-provenance.md   # Authorship/licenses and origin
├── src/
│   ├── main.tsx
│   ├── app/
│   │   ├── App.tsx
│   │   ├── routes.tsx
│   │   └── AppShell.tsx
│   ├── styles/
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   └── Status.tsx
│   │   └── navigation/
│   │       └── CourseRail.tsx
│   ├── content/
│   │   ├── types.ts
│   │   ├── chapters.ts
│   │   ├── index.ts
│   │   ├── validate.ts
│   │   └── lessons/
│   │       ├── pc-anatomy.ts
│   │       ├── cpu-basics.ts
│   │       ├── gpu-frame.ts
│   │       ├── motherboard.ts
│   │       ├── memory-storage.ts
│   │       ├── power-supply.ts
│   │       ├── airflow.ts
│   │       └── assemble-pc.ts
│   ├── features/
│   │   ├── course/
│   │   │   ├── LearnPage.tsx
│   │   │   ├── LessonNotebook.tsx
│   │   │   └── CompletionAction.tsx
│   │   ├── player/
│   │   │   ├── playerReducer.ts
│   │   │   ├── usePlayback.ts
│   │   │   ├── LessonPlayer.tsx
│   │   │   └── PlayerControls.tsx
│   │   └── labs/
│   │       ├── LabsPage.tsx
│   │       ├── compatibility/
│   │       │   ├── CompatibilityLab.tsx
│   │       │   ├── catalog.ts
│   │       │   └── evaluateCompatibility.ts
│   │       └── airflow/
│   │           ├── AirflowLab.tsx
│   │           └── airflowModel.ts
│   ├── visuals/
│   │   ├── SceneStage.tsx
│   │   ├── sceneRegistry.ts
│   │   ├── types.ts
│   │   ├── primitives/         # Callout, flow path, component shapes
│   │   └── scenes/             # One or more focused files per lesson/lab
│   ├── stores/
│   │   ├── progressStore.ts
│   │   └── storage.ts
│   └── utils/
│       └── cn.ts
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
└── index.html
```

This is a proposed decomposition, not existing code. Add files only when needed; keep feature ownership and import direction clear. Generic UI must not import lesson-specific or lab-specific rules.

## 3. Data-driven lesson model

Define the stable shared contracts in `src/content/types.ts` and `src/visuals/types.ts`. Use a typed registry of local scene components; content contains keys and serializable data, never JSX, eval, remote code, or raw HTML.

```ts
// content/types.ts
export type LessonId = string;
export type ChapterId = 'foundations' | 'components' | 'build-cooling';
export type SceneKey =
  | 'pc-anatomy' | 'cpu-basics' | 'gpu-frame' | 'motherboard'
  | 'memory-storage' | 'power-supply' | 'airflow' | 'assemble-pc';

export interface SourceRef {
  title: string;
  url: string;
  reviewedOn: string; // YYYY-MM-DD
  supports: string;
}

export interface LessonStep {
  id: string;
  title: string;
  explanation: string;
  diagramDescription: string;
  scene: SceneKey;
  variant: string;
  durationMs: number;
}

export interface Lesson {
  id: LessonId;
  chapter: ChapterId;
  title: string;
  summary: string;
  estimatedMinutes: number;
  steps: readonly LessonStep[];
  takeaways: readonly string[];
  sources: readonly SourceRef[];
}

// visuals/types.ts
export interface SceneProps {
  variant: string;
  description: string;
  reducedMotion: boolean;
}
```

A lesson generally uses one scene key with variant identifiers for its steps. Scene registry exports supported variants and renders based on the current variant. Validate every lesson ID and unique step ID within it, chapter membership, required strings and sources, step count (4–7), supported scene/variant, timing (1000–30000ms inclusive), and HTTPS source URLs. A valid catalog has exactly eight v1 lessons with stable IDs and each chapter listed in order. During development incomplete draft lessons may not ship; publication requires review of supporting claims, diagram accuracy, and URLs.

Catalog API: `getLesson(id: string): Lesson | undefined`; `getNextLesson(id: string): Lesson | undefined`; `validateLessons(lessons: readonly Lesson[], supportedVariants: Readonly<Record<SceneKey, readonly string[]>>): string[]` (empty array means valid). Invalid lesson paths return a friendly not-found view, not a blank page.

## 4. Playback architecture

The reducer is the source of truth for a lesson; presentational animation never changes completion or step selection.

```ts
export interface PlayerState {
  index: number;
  playing: boolean;
  paused?: true;
}
export type PlayerAction =
  | { type: 'PLAY' } | { type: 'PAUSE' }
  | { type: 'NEXT' } | { type: 'PREVIOUS' }
  | { type: 'GOTO'; index: number }
  | { type: 'REPLAY' } | { type: 'TICK' }
  | { type: 'RESET' };

export function reducePlayer(
  state: PlayerState,
  action: PlayerAction,
  stepCount: number
): PlayerState;
```

Invariants:
- First step index 0, paused. No auto-completion and no auto-navigation.
- With zero steps, return `{index:0, playing:false}` defensively; catalog validation prevents a zero-step lesson from reaching the player.
- Index clamps to valid bounds; non-finite/fractional GOTO is ignored.
- NEXT, PREVIOUS, GOTO, REPLAY and RESET pause. REPLAY/RESET select index 0.
- PLAY at the final step remains paused (use Replay to start again).
- TICK advances only while playing; reaching the last step stops automatically. No stale timeout after pause, manual seek, lesson change, unmount, or preference changes that affect scheduling.
- Keep one cancellable timeout active in a React effect. Schedule countdown updates against the step deadline to avoid accumulating drift. Clear the timeout on cleanup. Save the remaining duration on pause, including when hidden. Resume the same diagram and deadline interval. Clear the saved position on navigation or replay.
- Reduced motion controls visual transitions independently of the playback state; manually selected step is always immediately reflected in text.

`usePlayback(lesson: Lesson)` exposes state, dispatch and shortcut actions to `LessonPlayer`; key player by lesson ID. Use fake timers in unit/integration tests for pause, rapid skip, final state and unmount.

## 5. Persistence, state and privacy

Persist versioned preferences under `riglab:v1` only:
```ts
interface SavedProgress {
  version: 1;
  completedLessonIds: string[];
  theme: 'light' | 'dark' | 'system';
}
```

A guarded storage abstraction provides safe load/save when storage is missing, disabled, over quota, malformed or old. Parse unknown JSON with narrow runtime guards; drop unknown lesson IDs, deduplicate completions, prefer defaults for invalid fields. Do not crash or overwrite unrelated storage. If persistence is unavailable, current-session learning still works. Persist idempotent completion only when the learner uses the final-step completion button and persist explicit theme changes; no timer or personal data. Current step state is local to a lesson and resets on route changes. Session-level lab selections reset on leaving their route. Theme respects OS selection while in system mode and updates without reloading.

Store API: `markComplete(lessonId: LessonId)`, `resetProgress()` (confirm in UI before clearing), `setTheme(theme: SavedProgress['theme'])`. Progress is unique valid completed IDs divided by the catalog size. No cookies, tracking, user accounts, or analytics in v1.

## 6. Lab contracts

### Compatibility

Fictional part records (no vendor model names):
```ts
type Socket = 'S-A' | 'S-B';
type MemoryFamily = 'DDR4' | 'DDR5';
interface Cpu { id: string; label: string; socket?: Socket }
interface Board { id: string; label: string; socket?: Socket;
  memoryFamily?: MemoryFamily }
interface Memory { id: string; label: string; memoryFamily?: MemoryFamily }
interface Selection { cpu?: Cpu; board?: Board; memory?: Memory }
type RuleStatus = 'compatible' | 'incompatible' | 'unknown' | 'not-selected';
interface RuleResult {
  id: 'cpu-socket' | 'memory-family';
  status: RuleStatus;
  explanation: string;
}
```

`evaluateCompatibility(selection: Selection): readonly RuleResult[]` returns two ordered independent checks. Missing selections → not-selected; both selected but missing metadata → unknown; known values equal → compatible for that rule only; known unequal values → incompatible. Example fixtures: CPU-A S-A, CPU-B S-B, Board-A S-A DDR5, Board-B S-B DDR4; Memory-4 and Memory-5; Board-U with missing fields. Overall summary: any known incompatibility means a mismatch; otherwise any unknown or missing selection means insufficient information; otherwise both modeled checks pass. Never claim whole-build real-world compatibility from these two rules. Complexity O(r) per update for r rules, O(1) for two v1 rules.

### Airflow

```ts
interface FanState { front: boolean; top: boolean; rear: boolean }
```
`getActiveFlows(state: FanState): readonly ('front-intake' | 'top-exhaust' | 'rear-exhaust')[]` returns enabled flow IDs in listed order; disabled fans produce no corresponding arrow. Default all enabled. Stateless pure model, O(1), no physical temperature estimation.

## 7. Performance and reliability

- Static content with route-level code splitting; load the current scene, not all scenes or all lab assets. Avoid oversized image libraries, unneeded icon packs and heavy 3D dependencies.
- Limit SVG elements to educational detail. Animate transform/opacity and selected path properties; avoid expensive filters. Stop animations when paused/hidden; avoid setInterval and uncontrolled looping.
- Use local fonts with fallbacks and stable diagram dimensions to avoid layout shift.
- Do not add service worker/offline caches in MVP; no backend/network dependency after the initial app assets are loaded. Handle asset load failures with a readable explanation/retry affordance.
- Targets: initial application route JS ≤200 KiB gzip excluding fonts, LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 in defined representative environments. Document measurements and trade-offs; do not claim unmeasured metrics.
- Deployment includes a SPA route fallback preserving assets, verified through direct-load lesson/lab routes and 404 handling. No credentials or secrets needed.

## 8. Required commands

After scaffolding establishes the actual scripts:

| Command | Purpose |
| --- | --- |
| `npm ci` | Install pinned dependencies |
| `npm run dev` | Local development |
| `npm run typecheck` | TypeScript strict checking |
| `npm run lint` | ESLint |
| `npm run format:check` | Formatting check |
| `npm run test` | Vitest non-watch validation |
| `npm run test:e2e` | Playwright suite (start test web server) |
| `npm run build` | Production bundle |
| `npm run preview` | Local production preview |

Run the commands in CI with a pinned lockfile. CI must not publish a production deployment automatically without the user's chosen repo and deployment authorization.

## 9. Deferred technology

No Next.js / server-side rendering unless search indexability or a future server requirement justifies migration; no DB, auth, AI, price scraping or 3D runtime in v1. For a future 3D assembly lab, evaluate Three.js / React Three Fiber and Blender-authored glTF assets in a separate plan. Keep 2D lessons independent. A live parts catalog would require a licensed data source, factual validation, versioned hardware records, and its own architecture. Do not add them speculatively.
## Diagram state

CSS offset paths reuse the local SVG flow geometry for finite directional pulses. CSS media queries disable these effects alongside the Motion reduced-motion contract. A fresh Play remounts the scene inside the persistent camera. Pause preserves that scene, suspends CSS keyframes with animation-play-state and pauses active CSS transitions through the Web Animations API.

[Runtime observations](docs/animation-system.md) support retaining React SVG and Motion for independent transitions. Keep the camera fixed while comparing seated and lifted parts. Across steps, use a persistent SVG group with scene-specific framing. DiagramViewport owns the shared lesson and lab SVG, zoom controls and accessible name. Native viewport scroll handles user panning and a cancellable transform bridges the fitted and enlarged layouts. Use local stage state for the comparison, reset it on step change and project it into the scene and SVG description. The comparison does not write progress or introduce a second clock.
