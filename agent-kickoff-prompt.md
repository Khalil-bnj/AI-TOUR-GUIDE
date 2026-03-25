# Agent Kickoff Prompt

Paste this as your first message to the GitHub Copilot agent in VS Code.

---

## Prompt

```
Read the file `.github/copilot-instructions.md` in full before writing any code.

That file is your single source of truth for this project. It defines:
- The folder architecture you must follow exactly
- The tech stack (Angular 20, standalone components, TypeScript 5.8)
- The Tailwind-only styling rule (no CSS files, no inline styles, ever)
- The design system tokens (colors, typography, spacing)
- Component anatomy and signal-based patterns
- Routing structure (lazy-loaded features, layout wrappers)
- HTTP interceptors and Strapi data service conventions
- File naming conventions
- A pre-flight checklist to verify before every file you create

Once you have read and understood the instructions file, confirm with a brief summary of the key rules, then wait for my first task.

Do not generate any code yet.
```
