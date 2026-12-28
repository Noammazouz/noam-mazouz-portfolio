---
paths:
  - "src/**/*.{tsx,css}"
---

# Design

- The direction is dark editorial: near-black ink with a lime signal accent, Space Grotesk plus JetBrains Mono, and a subtle blueprint grid.
- Use only tokens from `@theme`: `ink`, `surface`, `raised`, `line`, `paper`, `mute`, `signal`, `signal-dim`. **No hex colors in components.**
- Skill and contact icons come from `simple-icons` path data rendered locally (`components/icons/SkillMark.tsx` and `skillIcons.ts`) in brand colors. `brandFill()` lightens near-black logos. LinkedIn is stored locally because simple-icons dropped it. Brands without a logo (Java, SQL, Visual Studio, VS Code, Windows) stay as text.
- Contact is a list of rows (Gmail, LinkedIn, GitHub, CV), each with an icon, a handle and a `→`. The Gmail row is a `mailto:` link, with Copy email below.
- The case-study back link reads "Back". Avoid shell jokes like `cd ../work`.
- Use CSS for animation, with `IntersectionObserver` reveals. Every animation respects `prefers-reduced-motion`. Canvas effects pause when off-screen or when the tab is hidden.
