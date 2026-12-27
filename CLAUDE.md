@AGENTS.md

# Brent Manzo portfolio

Single-page, dark-only portfolio: Next.js App Router, React 19, TypeScript, Tailwind CSS 4. Exported as static files (`output: "export"`), so there is no server at runtime: no API routes, server actions, or anything else that needs a Next.js server.

## Commands

- `npm run dev`: local dev server
- `npm run lint`: ESLint
- `npx tsc --noEmit`: type check
- `npm run build`: production build into `out/`; also validates `data/portfolio.json`

There is no test suite. Run lint and build before calling a change done. `npm run start` does not work with static export; serve `out/` with a static file server instead.

## Architecture

- `data/portfolio.json` holds all portfolio content. Change content here, not in components.
- `lib/portfolio-content.ts` defines the content types and a hand-written validator that runs on import, so bad data fails the build with a field path. It rejects unknown fields and requires exactly three projects, `YYYY-MM` dates, HTTPS URLs, and image paths under `/images/`, with image and alt text supplied together.
- Adding or changing a content field means updating the interface, the parser, and `specs/001-engineer-portfolio/contracts/portfolio-content.schema.json`.
- `app/page.tsx` passes content to the section components in `app/components/` as props. Only `ContactForm`, `Portrait`, and `ProjectPreview` are client components.
- The contact form validates in the browser and opens a `mailto:` link. It does not send anything.

## Conventions

- Styling lives in `app/globals.css` as semantic classes (`.project`) built on the tokens in `app/tokens.css` (`--color-accent`, `--color-paper-2`, `--space-lg`), with element defaults in `app/base.css`. Follow that pattern rather than introducing utility classes or one-off colors.
- Images use `next/image` with `unoptimized`, which static export needs.
- `.specify/memory/constitution.md` has the binding project principles: accessible semantic HTML, dark by default, purposeful motion that respects reduced-motion, minimal client JavaScript, and no new dependency without a clear user-facing benefit.
- Check layout, navigation, control, and animation changes at mobile and desktop widths and with the keyboard.
- Feature specs live in `specs/`. The Spec Kit skills in `.github/skills/` are set up for GitHub Copilot.
