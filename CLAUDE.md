# CLAUDE.md

End-to-end test suite for https://www.saucedemo.com, built with **Playwright** in
**TypeScript (ES modules, `strict` mode)** using the **Page Object Model**. Chromium only. No API tests (yet).

## Language

**All project content must be written in British English** — code comments, test titles,
documentation, agent and skill files, commit messages and replies about the project.

## Commands

```bash
npm test                 # run the whole suite (headless)
npm run test:headed      # watch the browser
npm run test:ui          # Playwright UI mode
npm run test:debug       # step through with the inspector
npm run report           # open the last HTML report
npm run typecheck        # TypeScript type check (tsc --noEmit)
npx playwright test tests/cart.spec.ts:13   # one test, by file and line
```

## Architecture

- `playwright.config.ts` — baseURL, `testIdAttribute: 'data-test'`, a `setup` project that
  logs in once and saves `.auth/user.json`, and a `chromium` project that reuses it.
- `pages/` — page objects (`BasePage` + one class per page, `components/HeaderComponent`).
- `fixtures/test-fixtures.ts` — exposes page objects as typed fixtures; specs import `test`/`expect` from here.
- `test-data/` — users, products, customer details and expected messages.
- `tests/` — `auth.setup.ts` and one `*.spec.ts` per feature.
- `tsconfig.json` — type checking only (`noEmit`); Playwright runs the `.ts` files directly.
  Relative imports keep the `.js` extension (Node ESM style), e.g. `'../pages/LoginPage.js'`.
- `.github/workflows/playwright.yml` — type check + tests on every push and pull request; uploads the HTML report.

Conventions are in `.claude/skills/playwright-conventions/SKILL.md` — follow them.

## AI agents

| Agent       | Role                                                | Can edit files? |
| ----------- | --------------------------------------------------- | --------------- |
| `developer` | Writes tests and page objects, and fixes bugs.      | Yes             |
| `reviewer`  | Finds bugs, flakiness and inconsistencies; reports. | No              |

## Orchestration

The main Claude Code session is the **orchestrator**. The user talks only to the orchestrator;
the sub-agents never address the user directly, and the user is never sent to a sub-agent.

- **Who gets the job.** A request to write, change or fix code goes to `developer`.
  A request for a code review goes to `reviewer`. Small read-only questions (where a file is,
  what a command does) are answered by the orchestrator itself, without a sub-agent.
- **Self-contained briefs.** Sub-agents start without the conversation's context, so every
  brief states the goal, the files involved and any constraints.
- **Hand-overs go through the orchestrator.** Sub-agents do not talk to each other: the
  orchestrator passes the output of one to the next (for example, the reviewer's report
  becomes the developer's fix brief).
- **Default loop for a code change:** developer writes → reviewer reviews → if there are 🔴 or
  🟡 findings, developer fixes → orchestrator reports back. Allow at most one extra fix round;
  after that, ask the user how to proceed.
- **Back to the user.** The orchestrator always reports the outcome: what was done, which
  files changed, the type check and test results, and any open points. It summarises; it does not
  paste raw sub-agent output.

Example requests (all addressed to the orchestrator):

- "Add a test for problem_user on the products page."
- "Review my uncommitted changes."
- "Fix the failing checkout test."
