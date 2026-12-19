---
name: fix-bug
description: Step-by-step procedure for fixing bugs in this saucedemo.com Playwright project — failing or flaky tests, a failed GitHub Actions run, or findings from the reviewer's report. Use when asked to fix, repair or debug something.
---

# Fixing a bug

Always apply the `playwright-conventions` skill while following these steps.
The golden rule: **fix the cause, not the symptom.** A test that goes green because it no
longer checks anything is worse than a red test.

## Step 1 — Collect the evidence

Find out exactly what is wrong before touching any code.

- **A failing test:** run it on its own and read the whole error:
  `npx playwright test tests/<file>.spec.ts:<line>`
  Note the test name, the failing line, and the _Expected_ vs _Received_ values.
- **A failed CI run:** read the log of the failed step (`gh run view --log-failed` if the
  GitHub CLI is available, or ask the user to paste it) and download the `playwright-report` artefact.
- **A reviewer finding:** read the finding, then open the `file:line` it points to.
- **A flaky test:** reproduce it with `npx playwright test tests/<file>.spec.ts --repeat-each=10`.

If you cannot reproduce the problem, say so. Do not change code on a guess.

## Step 2 — Find the cause

Use the evidence: the error message, the screenshot, the video and the trace
(`npx playwright show-trace test-results/<folder>/trace.zip`). Then decide which kind of bug it is:

| Kind of bug                                                | Typical sign                                                        | Where to fix                                                                         |
| ---------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **The site changed** (a renamed button, a new `data-test`) | "element not found", timeout waiting for a locator                  | the locator in `pages/`                                                              |
| **The test is wrong** (wrong expected value, wrong logic)  | "Expected … Received …" with a value that the site has always shown | the spec in `tests/` or the value in `test-data/`                                    |
| **Timing / flakiness**                                     | passes sometimes, fails sometimes                                   | the missing `await`, or a non-retrying check to turn into a web-first assertion      |
| **Configuration / CI**                                     | only fails on CI, or every test fails                               | `playwright.config.ts` or `.github/workflows/` — explain the change before making it |
| **A real bug in the website**                              | the site really behaves wrongly                                     | **do not hide it** — see below                                                       |

### When the website itself is wrong

The job of the suite is to catch these. Never change the test to accept wrong behaviour.
Report it to the user with the evidence. If they agree the test should stay red for now,
mark it with `test.fail()` and a comment explaining the known bug, so the suite stays useful.

## Step 3 — Fix it

- Make the **smallest change** that removes the cause. Do not refactor unrelated code.
- If the same mistake appears in other places, fix them all and list them.
- Never use `waitForTimeout`, never remove or weaken an assertion, never add `test.skip`
  just to make the run green.

## Step 4 — Prove the fix

```bash
npx playwright test --forbid-only tests/<file>.spec.ts:<line>           # the broken test is now green
npx playwright test --forbid-only tests/<file>.spec.ts --repeat-each=5  # and it stays green
npm run typecheck
npx playwright test --forbid-only                                       # nothing else broke
```

Also check the test can still fail: temporarily change the expected value and see it go red.

## Step 5 — Explain the fix

Reply in British English, in simple, clear words:

```markdown
## Bug fixed

**What was wrong:** <one sentence>
**Why it happened:** <the cause, not the symptom>
**What I changed:** `path/to/file.ts:42` — <change>
**Proof:** <the commands you ran and their results>
**How to spot it yourself next time:** <one tip>
```

Suggest asking the **reviewer** agent to check the fix.
