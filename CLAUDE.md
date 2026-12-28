# CLAUDE.md

Personal portfolio for Noam Mazouz, a B.Sc. Computer Science graduate (Hadassah Academic College, 2023–2026) seeking a **junior software development position**.

- Live: https://noam-mazouz.netlify.app/ (Netlify, auto-deploys from `main`)
- Repo: https://github.com/Noammazouz/noam-mazouz-portfolio

## Stack

React + Vite SPA, TypeScript strict, Tailwind. Versions are in `package.json`.

## Commands

- `npm run dev`: local server at http://localhost:5173
- `npm run check`: typecheck, lint, Prettier check, tests, build, `npm audit --audit-level=high`, `scripts/guard.mjs`
- **A task is not done until `npm run check` passes.** Never skip, weaken or disable a gate to make it pass.

## Workflow rules

- Commit only when asked. One task per commit. Use lowercase conventional commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`).
- **Never push unless Noam explicitly says "push".** Pushing deploys the site.
- Work on `feture/dev`. `main` auto-deploys: never commit on it unless Noam explicitly asks.
- Don't switch or create branches without asking. If the current branch is `main`, stop and ask before changing or committing anything.
- On Windows/PowerShell, pass multi-line commit messages with a here-string (`@" ... "@`), not a bash heredoc.
- `ralph/` holds the Ralph loop (`PROMPT.md`, `fix_plan.md`, `progress.md`). When working through the loop, take one unchecked item, finish it, run the gates and log it in `progress.md`.

## Layout

- Personal content lives in `src/data/*.ts`. Components never hard-code bio text, links or project facts.
- `private/cv.txt` (gitignored) is the source of truth for CV content. Never commit anything in `private/`.

## Content rules

- Content comes only from the CV, GitHub READMEs and LinkedIn. **Never invent** metrics, course names, job titles or team details. If something is unknown, use a neutral label such as "Degree project".
- Never show a phone number, home address or ID. The email is stored as `emailParts` and assembled at runtime with `getEmail()`.
- The CV is an external Google Docs link, never a hosted file.
- Projects are static data. Deleting or privatizing a GitHub repo does **not** update the site; edit `projects.ts`, `timeline.ts`, `sitemap.xml` and the tests together.
- The project list lives in `src/data/projects.ts`. IncidentIQ was removed on purpose; do not re-add it.
- Positioning is **junior software development**, matching the CV. Do not reintroduce cybersecurity, SOC or analyst job titles. The SIGINT shift-manager experience stays as background.
- No fake git-log styling such as commit hashes, `feat:` titles or `HEAD` in the UI. The timeline uses plain dates and titles.
- Use real arrow characters (`→`, `←`), never HTML entities like `-&gt;`.
- Under `exactOptionalPropertyTypes`, omit optional fields such as `video` instead of setting them to `undefined`.

## Security (strict; ask before relaxing anything)

- The CSP in `netlify.toml` is `default-src 'self'`, `img-src 'self' data:`, with no `unsafe-eval` and no inline scripts or styles. **If a change needs a CSP relaxation, stop and ask.**
- This means: no CDN images or icons (no `cdn.simpleicons.org`), no remote fonts, no analytics or trackers, no YouTube iframe (link out instead), no inline JSON-LD, and no `element.style` or library code that sets inline styles (Radix Dialog was avoided for this reason; the palette uses a native `<dialog>`).
- No `dangerouslySetInnerHTML`, `innerHTML`, `eval` or `new Function`; ESLint enforces this.
- External links go through `ui/ExternalLink.tsx`: https-only, `target="_blank"` with `rel="noopener noreferrer"`, and a screen-reader "(opens in a new tab)" label.
- Browser APIs such as the clipboard are feature-detected and fail gracefully.
- `.gitignore` blocks `.pdf/.doc/.docx/.odt/.rtf`, `.env*` and `private/`. `scripts/guard.mjs` fails the check if documents, secrets or Israeli phone numbers are tracked.
- Add dependencies only if they clearly beat about 50 lines of code. `npm audit` must stay clean and the lockfile is committed.

## Code conventions

- No `any`, `@ts-ignore`, or `eslint-disable` to silence real issues.
- Function components and hooks only. Clean up listeners, rAF loops and observers on unmount.
- Accessibility: semantic landmarks, one `h1` per route, visible focus styles, `button` for actions and `a` for navigation. Decorative visuals and icons get `aria-hidden="true"` while the text stays the accessible name. Contrast meets WCAG AA.
- Each section or page has a Vitest + Testing Library smoke test. `src/test/setup.ts` stubs `scrollTo`, canvas, `dialog`, `IntersectionObserver`, `ResizeObserver` and `matchMedia`.
- One component per file.

## Dead code and duplicates

- After every code change, run `npx knip` (dead code) and `npx jscpd src scripts --min-tokens 50` (duplicates).
- Remove dead code and merge duplicates that the change introduced. Report older findings instead of fixing them unasked.
- Verify a finding with a search before deleting anything. An export used only inside its own file is not dead code.

## Gotchas

- ESLint is pinned to v9 because `eslint-plugin-jsx-a11y` does not support v10. Don't upgrade it or use `--legacy-peer-deps`.
- Use `tsc --noEmit`, not `tsc -b`; the project has no project references.
- Command-palette jumps to home sections from a case study must navigate to `{ pathname: "/", hash }`. `ScrollManager` retries the hash scroll on requestAnimationFrame until the section exists.
- When a project page is opened for the first time, it briefly shows "loading..." while the lazy chunk downloads. That is expected.
