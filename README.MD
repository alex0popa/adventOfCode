# Advent of Code (TypeScript)

Personal Advent of Code solutions and runner built with TypeScript, `tsx`, ESLint, and Prettier.

## Setup

1. Install dependencies (also configures Git to use `.githooks/` via the `prepare` script):
   ```bash
   npm i
   ```
2. Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
3. Set `SESSION` in `.env` to your `session` cookie from `adventofcode.com` (Browser DevTools → Application/Storage → Cookies → `https://adventofcode.com` → `session`). Required only to auto-download inputs and puzzle descriptions.

## Usage

Run from the repository root:

- **Run a day once** (downloads missing puzzle description & input, scaffolds boilerplate if the solution does not exist yet, then executes it):
  ```bash
  npm run day -- <day> <year>
  ```
- **Watch mode** (re-runs on changes in `solutions/`, `helpers/`, or `inputs/`):
  ```bash
  npm run dev -- <day> <year>
  ```
- **Defaults:** Omitting `<day>` and `<year>` uses the current date and year. For the current year, `server.ts` only runs in December; valid range is days `1..25` and years `2015..<currentYear>`.
- **Direct execution** (skips runner checks/downloads if the `.in` file already exists):
  ```bash
  npx tsx solutions/year_<YEAR>/day_<DAY>.ts
  ```

## Scripts

| Script                                      | Description                                                                         |
| ------------------------------------------- | ----------------------------------------------------------------------------------- |
| `npm run day -- [day] [year]`               | Run the solution for a given day and year via `server.ts`.                          |
| `npm run dev -- [day] [year]`               | Run `server.ts` in watch mode.                                                      |
| `npm run lint`                              | Check code style and formatting with ESLint + Prettier.                             |
| `npm run lint:fix`                          | Auto-fix ESLint and Prettier issues across the repo.                                |
| `npx tsc --noEmit --ignoreDeprecations 6.0` | Type-check the repository (`tsconfig.json` uses TS 6 + `moduleResolution: "node"`). |

> Note: Older solutions contain pre-existing lint errors. Prefer `npx eslint <file>` for targeted checks instead of running `npm run lint:fix` globally.

## Project Structure

```text
.
├── server.ts            # CLI runner: downloads puzzle/input, scaffolds boilerplate, runs solution
├── helpers/             # Reusable utilities (API, I/O, grids, graphs, A*/Dijkstra, math, strings, TS)
├── solutions/           # Solutions grouped as year_<YEAR>/day_<DAY>.ts
├── inputs/              # Cached puzzle inputs as year_<YEAR>/day_<DAY>.in
├── problems/            # Cached puzzle HTML descriptions as year_<YEAR>/day_<DAY>.txt
├── AGENTS.md            # Operational guide and conventions for AI coding agents
├── .githooks/           # Versioned Git hooks (pre-push lint/format/typecheck)
└── .env.example         # Environment variable template (SESSION cookie)
```
