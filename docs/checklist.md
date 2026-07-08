# Reference — what testfrisk checks

Per-branch, not per-file. A green suite at 90% coverage says nothing about the branch
you added ten minutes ago. Examples are TypeScript/JavaScript-flavored.

## New branch with no test reaching it (HIGH)

A new `if`/`else if`/`case`/`catch`/ternary/early-return with real consequence (money,
auth, data write, validation) that no test supplies inputs to enter.

**Fix:** add a test whose inputs drive execution INTO the branch and assert its effect.

## New error path untested (HIGH)

A new `throw`, a new `catch`, a rejected promise branch — the most-skipped and most
load-bearing. A `try` with a fresh `catch` no test triggers.

**Fix:** add a test that forces the failure and asserts the error/handling.

## Branch called but not entered (MEDIUM)

A test calls the changed function but never supplies inputs to reach the new path, or
asserts nothing about its effect. The name looks like coverage; the execution isn't.

**Fix:** add inputs that enter the branch + an assertion on its output.

## Changed condition, only old side tested (MEDIUM)

A boolean/condition changed (`>` → `>=`, added `&& flag`) but tests only exercise the
old side. The new behavior at the boundary is unverified.

**Fix:** add a boundary-case test for the new side.

## Not a finding

A pure rename/move, a comment, a type-only change, a logging line, or a new branch
already reached by an existing test. testfrisk says so and moves on — no invented gaps.
