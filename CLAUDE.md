# Hello MHAL

A tiny web app used to practice spec-driven, verification-driven development.

## Commands
- `npm run dev`: open the app at http://localhost:4173
- `npm test`: unit tests, fast
- `npm run test:e2e`: browser tests
- `npm run check`: everything, run before opening a PR

## Layout
- `site/`: the whole app. Plain HTML, CSS and JavaScript, no build step
- `site/lib/`: pure logic, no DOM access, always unit tested
- `docs/specs/`: what we agreed to build. `docs/plans/`: how
- `tests/unit/`: written by the builder. `tests/e2e/`: written by the tester

## Rules
- No feature code without a merged spec that has verification criteria.
- Write a failing test first, then the smallest change that passes it.
- If the spec is unclear, ask. Do not guess.
- Show user input with `textContent`, never `innerHTML`.
- Pass the current time in as an argument, so tests do not depend on the clock.
- Do not add dependencies or change CI without asking.
- Work on a branch. `main` changes only through a pull request.
- Never commit secrets. This repo may be public.
- Explain Git steps in plain words. Some of us are learning.
