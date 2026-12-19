# RigLab

An interactive handbook for gaming PC hardware. Eight lessons contain 46 illustrated steps. Two local labs explore part matching and airflow. No account, API keys or backend are required.

## Run locally

Use Node 24.24.0 from `.nvmrc` and npm 11.16.0. From the repository root run

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For a production preview run `npm run build` followed by `npm run preview`.

## Navigate

- `/` and `/learn` lead to `/learn/pc-anatomy`. All eight `/learn/:lessonId` links support refresh. Use Curriculum on narrow screens.
- `/labs` links to `/labs/compatibility` and `/labs/airflow`. Unknown app routes offer a return link.
- Press Ctrl K or Command K to search lesson titles and concepts. Focus the player to use Left and Right, Space to play or pause, and R to replay. Buttons retain native Space behavior. Focus an enlarged diagram to pan with arrow keys.
- Completion is manual on the last step. Progress and theme share `riglab:v1` in local storage. Reset clears completed lessons after confirmation. If storage is blocked, changes last for the session. Current steps and lab inputs are transient.

## Verify

```sh
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright starts the production preview on port 4173. Stop other previews on that port first. CI installs Chromium with system dependencies and runs these checks on pushes and pull requests. No deployment step is configured.

## Edit lessons

Keep the ID order and chapters in `src/content/chapters.ts` aligned with `src/content/index.ts`. Edit the typed records under `src/content/lessons`. Each lesson needs 4–7 distinct steps with a readable description, a registered scene variant and a dwell time from 1,000 to 30,000 ms. Record primary sources, review dates and the claims each supports. Validate the source against the diagram as well as the text.

Register supported variants and scene components in `src/visuals/sceneRegistry.ts`. Draw inside the 36-unit safe margin of a 960 × 600 viewBox. Preserve the text equivalent and static reduced-motion state. Update the curriculum fixtures, [artwork record](docs/artwork-provenance.md) and browser checks when changing content. Inspect each step in both themes, including narrow screens.

## Scope and measurements

Diagrams simplify geometry and flow. The assembly overview cannot replace manufacturer instructions. Compatibility covers fictional socket and memory-family matches only. Airflow shows direction only. No real component guarantee, performance estimate or temperature prediction is provided.

The initial lesson budget is 200 KiB gzipped JavaScript excluding fonts. For a cold Chromium context, collect JavaScript resource paths from the Performance API on `/learn/pc-anatomy` and sum Node zlib gzipSync lengths of those files in `dist`. The release check loaded only the entry and Rolldown runtime, about 129 KiB combined. Other scenes and lab pages load on demand.

Targets are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. One unthrottled localhost production preview in headless Chromium at 360 × 850 and 1440 × 850 reported LCP of 0.11–0.13 s and cumulative layout shifts below 0.002 through a single Next click. Observed click event durations were 16 and 24 ms respectively. These are lab observations. Field INP and real-user percentiles are unavailable.

## Deploy after approval

For an authorized Vercel project use the repository root, Node 24, install with `npm ci`, build with `npm run build` and serve `dist`. The rewrite in `vercel.json` sends app paths to the SPA while leaving assets and fonts alone. Verify the target branch before enabling automatic deployments. On an approved preview refresh a lesson and each lab, open an unknown app path, and verify a missing asset returns 404. Confirm the working name is available before public launch.
