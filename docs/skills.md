# RigLab development tools

The project uses Node 24.24.0 and npm 11.16.0. Run npm ci for the locked runtime and test tools. Keep local skills outside Git and the production bundle.

## Project instructions

The Codex skill installer downloads the pinned repository archive, validates extraction paths and copies the specified skill directory into .agents/skills. For REA and Frontend Design the individual files were also fetched and verified against pinned Git blob IDs while archive downloads were pending. To reproduce on a clean checkout use its --dest .agents/skills --method download options with these repo, ref and path arguments in order. No upstream installation scripts, client registration or elevated permissions are required.

```text
morluto/rea 98f8f53e9b9a20c7bcd8e9fc84c619982c37b3d0 .agents/skills/reverse-engineer-anything
anthropics/skills c82f95bc9d46711013adb11f692bcd915f559ce0 skills/frontend-design
vercel-labs/agent-skills 18e8440f8e9eebe072fe1617bf19af957e942a97 skills/web-design-guidelines
```

- [REA](https://github.com/morluto/rea) v64 guides public runtime evidence collection and limits on inference. Only the instructions are local. Use Chromium DevTools through Playwright for DOM, network and motion measurements. No system MCP server or binary tooling.
- [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) uses the revision above for art direction, hierarchy and review of the actual rendered stage.
- [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) 1.1.0 supplies a bundled accessibility and interaction checklist. Its command.md SHA-256 matches the skill manifest.

## Existing capabilities

- [React Best Practices](https://github.com/vercel-labs/agent-skills) via the existing Vercel plugin 0.54.1 guides render boundaries and lazy loading.
- [Playwright](https://github.com/microsoft/playwright) 1.66.0 launched Chromium 160.0.8195.19. Use the project axe integration for automated accessibility checks.
- [Motion](https://motion.dev/docs/react-svg-animation) 15.0.3 provides SVG group transitions. Use RigLab’s typed React SVG primitives for illustration, with browser checks of viewBox, text and geometry. This covers the requested drawing capability without introducing another generator or remote asset service.
