# RigLab — Product & Design Specification

**Status:** Proposed v1 specification  
**Product:** An interactive visual guide to building and understanding gaming PCs  
**Reference:** [Designed to Scale](https://designed-to-scale.vercel.app/)  
**Audience:** First-time PC builders, students, and gaming enthusiasts who want to understand hardware rather than memorize part names.

## 1. Product direction

Follow the compact reference layout with warm paper, raised controls, an isometric grid and a connected timeline. Keep RigLab branding, code, copy and illustrations original.

This is not a storefront, benchmark database, RGB gaming landing page, or expensive 3D game. There is no account, checkout, parts pricing, or real-time hardware recommendation in v1.

### Core experience

1. Open a course lesson immediately; no splash screen or signup.
2. Explore a labeled hardware diagram.
3. Step through the explanation, or start playback.
4. Read what changed, why it matters, and the important takeaway.
5. Complete the lesson explicitly and continue.
6. Practice a related concept in a lab.

### Initial release

- Eight complete lessons, each with 4–7 meaningful steps.
- Two working labs: component compatibility and conceptual airflow.
- Course navigation, keyboard-accessible playback, local progress, and light/dark/system theme.
- Original 2D vector diagrams. Responsive layouts with equivalent text descriptions.
- English content. More courses, real parts database, 3D assembly and advanced simulations are future work.

## 2. Information architecture

| Route | Purpose |
| --- | --- |
| `/` | Redirect to `/learn/pc-anatomy` |
| `/learn/:lessonId` | Guided lesson workspace |
| `/labs` | Lab selection and concise descriptions |
| `/labs/compatibility` | Fictional component compatibility playground |
| `/labs/airflow` | Conceptual case airflow playground |
| `*` | Useful not-found view with return-to-course link |

Header: **RigLab** wordmark, Learn, Labs, progress shortcut, theme control. Only show navigation that works. The curriculum is divided into Foundations, Components, and Build & Cooling. Future sections are documented in the plan but omitted from the live navigation until usable. Search local lesson titles and concepts from the header.

## 3. Visual identity

**Name:** RigLab (working name, subject to availability check before public release).  
**Tagline:** Understand the hardware. Build with confidence.  
**Visual character:** Technical, approachable, calm, precise, subtle depth rather than flashy effects.

### Color tokens

Use semantic CSS variables in src/styles/globals.css. Warm ivory paper, ink outlines, pastel green selection, lavender notes and peach accents have dark equivalents. Component illustration colors identify part families rather than errors: CPU ochre, GPU violet, RAM blue, motherboard sage, storage slate-blue, PSU graphite, cooling cyan. Tune corresponding dark variants separately. Every part also has a label, recognizable silhouette, and/or pattern. Never rely on hue alone.

### Type, spacing and surfaces

- Use self-hosted IBM Plex Mono for the interface and diagrams with its license notice. Do not depend on live font fetches.
- Body: 15–16px, line height 1.55–1.65. Diagram labels: at least 12px at intended desktop rendering; on small screens provide an accessible legend and a zoomable/scrollable stage when necessary. Heading 28–32px, subhead 18–20px, compact navigation 14px.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48px; corners 8px controls, 12px panels, 16px stage. Fine 1px structural borders, minimal shadow; avoid card stacks, excess badges, gradients, glass effects, and decorative filler.
- Interactive controls have clear default, hover, active, focus, and disabled states. Focus indicators are at least 2px and never hidden.
- Build an original wordmark with a small abstract socket/trace mark; no vendor marks or copied logos.

## 4. Lesson workspace

### Desktop (1200px and up)

The left rail uses numbered chapter folders and a progress footer. The center panel holds the lesson heading, metadata, diagram, playback controls and connected timeline. The right column shows the current step, key idea, navigation and objectives. Keep all three visible at normal laptop heights. On phones the notes follow the timeline and step navigation stays within reach at the bottom. Use the same paper, shadows and control styling in labs.

### Tablet and phone

- 768–1199px: narrow or collapsible course rail; notebook stacks if columns become too narrow.
- Below 768px: header + course drawer + main content; no mandatory horizontal page scroll. Stage uses a responsive SVG viewBox. If a diagram needs detail, provide an explicit pan/zoom-capable viewport; major information remains in text below it.
- Touch targets at least 44×44 CSS pixels for primary controls; the step rail may scroll horizontally within its own region. Maintain focus visibility, drawer focus restoration, and readable labels.
- Target checks at 360px, 768px, 1024px, and 1440px. No clipping, invisible controls, or content lost to sticky UI.

## 5. Diagram and motion system

Use custom, original SVG components drawn to a shared coordinate system. Favor simple 2.5D/isometric solids and recognizable hardware silhouettes (board, CPU package, DIMMs, GPU, cooler, case, PSU, SSD). Illustrations must teach a specific spatial or functional relationship, not simply decorate the page.

- Each scene uses viewBox `0 0 960 600`, internal safe margin of 36 SVG units, consistent 2px stroke at base design size, and a persistent camera that eases between step-specific compositions. Keep the subject and its callouts in frame. Return to an overview for review.
- Separate the base silhouette, ports/pins, callouts, highlights, flow paths, and labels into reusable parts.
- Scene props derive from the selected step. Do not mutate component geometry or teach misleading spatial positions. Distinguish stylized schematic from literal connector layouts.
- Use dashed arrows for directional flow, solid lines for callouts, part tags for identity, and a patterned outline for focus. Add a small legend only when needed.
- Use modest depth and perspective (not photorealism). Avoid background blur, floating particle effects, and decorative animations that obscure content.
- Every lesson has descriptive text equivalent for the current diagram. SVGs include title/description; interactive controls have native semantics outside the artwork.

### Guided framing

Use a 780ms eased camera move between steps with no entry motion. Keep controls, notebook and timeline stationary. Zoom in centers the subject in a native scrollable viewport, preserving keyboard and touch panning. Fit diagram returns to the current composition over 360ms. Seeking while enlarged follows the new subject. Reduced motion shows the same end frames immediately.

### Animation

| Motion | Guidance |
| --- | --- |
| Step highlight | 180–260ms opacity/stroke transition |
| Component placement | 400–650ms spatial movement with a clear start/end |
| Connection / flow | 500–900ms path reveal or directional pulse |
| Section transition | 160–240ms fade; avoid page-wide motion |

Play one deterministic step at a time. No autoplay on lesson entry. A single Play/Pause button controls automatic progression. Previous, Next, accessible named-step buttons, and Replay always work while paused. Manual step changes and route changes pause playback; Replay resets to the first step and stays paused. When the last step is reached, playback stops, and the learner must explicitly mark the lesson complete. Respect reduced-motion preferences: show state changes without movement and keep manual controls usable. Do not force quizzes to be timed.

A fresh Play starts the current diagram animation immediately. Pause holds the frame, countdown and connector until Play resumes them. Replay and manual selection discard the paused position. During playback, show seconds until the next step and fill the connector toward it. Keep the countdown visible with reduced motion and update the connector only on step changes. The course bar counts completed lessons.

Keyboard: Left/Right previous/next; Space toggles playback when focus is inside the playback region and not on a native input/button; R replays when focus is in the playback region. Never intercept shortcuts in inputs, dialogs, or other regions. Visible shortcut help is concise.

## 6. Content templates

Each lesson declares:
- Stable ID, chapter, title, short objective and estimated reading time.
- 4–7 ordered steps (stable IDs, title, explanation, accessible diagram text, scene key and dwell time).
- Takeaways, terminology, and source references.
- Final manual completion action and next-lesson link.

Example lesson: **Inside a gaming PC**

| Step | Scene | Teaching point |
| --- | --- | --- |
| 1. Meet the system | Closed case fades into cutaway | A PC is a collection of cooperating parts. |
| 2. Find the board | Board highlighted | The motherboard provides physical connections and communication paths. |
| 3. Compute | CPU + GPU highlighted | General work and graphics work have distinct roles. |
| 4. Keep data close | RAM/SSD and conceptual paths | Temporary working memory differs from persistent storage. |
| 5. Supply and cool | PSU and fan highlights | Power and thermal management support stable operation. |
| 6. Review the build | Complete diagrams and labeled parts | Identify the major parts and their roles. |

Educational fact checks: use primary sources (processor/platform specifications, motherboard manuals, storage standards, OS or interface documentation, manufacturer's assembly and safety instructions). Capture URLs, relevant evidence and review date in the lesson records. The technical claims, compatibility rules, and physical assembly or electrical precautions are not publication-ready until verified. Do not use invented benchmarks, misuse realistic numerical metrics, imply measured airflow temperatures, or demonstrate opening a power supply. Assembly content stays conceptual unless manufacturer-specific instructions and safety details are reviewed.

## 7. Labs

### Compatibility

Fictional catalog with two CPU sockets, two matching boards, DDR4/DDR5 memory families, and one intentionally incomplete part record. Provide select controls, a live relationship diagram, and explanations (Compatible / Incompatible / Unknown / Not selected). The v1 checks only CPU–motherboard socket and RAM–motherboard memory family. Same family is not proof of real-world compatibility; firmware support, QVL, physical dimensions, power and exact connector requirements are unmodeled. Label fictional parts clearly and offer a reset.

### Airflow

A stylized case with front intake, top exhaust, and rear exhaust toggles. Show the qualitative air direction using blue/cyan intake and amber exhaust, labels, and arrows. Disabled fans no longer show their flow arrows. Labels update with state. Display a permanent notice: **Conceptual airflow only — not a thermal or fluid simulation.** No temperature or FPS claims. The reset state enables front intake and rear/top exhaust. Offer keyboard-accessible controls.

## 8. Accessibility and quality goals

- Target WCAG 2.2 AA applicable contrast, keyboard, reflow and semantics; verify via automation plus manual testing. Do not claim certification.
- Semantic headings, landmark regions, skip link, accessible navigation, native buttons, form labels, focus trap/restoration for the mobile drawer, step rail with aria-current, and a polite status for manually selected steps (avoid continuous autoplay announcements).
- Reduced-motion support and no information conveyed by color or animation alone.
- First route renders a meaningful shell and local course data without a network service. Route-level lazy loading for labs and unneeded illustrations.
- Performance budgets (targets to verify): initial application route JS ≤200 KiB gzip excluding fonts; LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 in defined representative environments. Report measured conditions; production field metrics require real traffic.
- No copyrighted reference artwork, copied website components, or unlicensed fonts. Maintain artwork provenance and review hardware factual claims before publication.

## 9. Definition of visual done

At desktop and mobile sizes all eight lessons are coherent; every step has distinct useful state, readable callouts, relevant explanation, no unintended overflow or overlap, and predictable navigation. Both themes and reduced motion keep the same information and controls. Labs demonstrate the actual chosen state, including unknown inputs, reset, and disabled controls. The finished design has its own RigLab identity while retaining the calm, interactive educational quality of the reference.
## Touch workbench

Keep previous and next available along the bottom on stacked layouts through 940px. Reserve scroll clearance for the bar and safe area. Primary touch targets are at least 44px square at supported widths. Increase diagram lettering for narrow fitted viewports and keep a visible pan hint while enlarged. Lessons and both labs share zoom and fit, with native touch panning, keyboard scrolling and reduced motion. Keep lab inputs beside the diagram on landscape tablets and group related controls below on smaller screens.

## Course illustration finish

Keep one light direction across the case, socket and chip edges. Use dark connector recesses, contact strips, mounting hardware and small highlights to distinguish physical parts from diagram labels. Trace a single packet along each active flow over 820ms. Keep static directional arrows, labels and focus outlines when reduced motion is requested. Use a 220ms note entrance and a 300ms active timeline transition.

## Applied reference findings

[Browser evidence](docs/reference-analysis.md) informs hierarchy and motion. Keep the diagram dominant. Use --surface-page (#f3ebdf / #201e1c), --ink (#241f1c / #fff5e6), --accent-soft (#d1e6b4 / #43573b) and --focus (#5350ac / #c7b8ff). Align spacing to 4px increments with optical adjustments at compact sizes. Use Plex Mono, 23–32px fluid lesson titles, 19px phone titles, 12–14px control text and 23-unit diagram tags. Use currentColor line icons with accessible button names.

Use the existing course drawer below 1200px, stacked workspace at 940px and compact controls at 700px. In assembly step two, show an exploded board by default with dashed guides and upright labels. A native control compares aligned and seated parts in 460ms, instantly with reduced motion. Update the text equivalent and keep zoom available. This is a conceptual comparison, not an installation procedure.
