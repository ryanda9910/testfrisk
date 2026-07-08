# Real runs

Actual testfrisk runs in Claude Code (not mockups), on planted examples.
Reproduce: install the skill, stage the example, run `/testfrisk`.

Command used (headless Claude Code, own auth, no API key in shell):
```
claude -p "use your testfrisk skill on the current staged diff in this repo. Output only the testfrisk report in its exact format." --allowed-tools "Bash(git diff:*)" "Read"
```

---

## Case 1 — a diff adds two new branches and renames a function

Staged: a new `throw` on `amount < 0` in `refund`, a new `case 500` in `fmtStatus`, and a
pure rename `getUser` → `fetchUser`. The suite stays green — it only ever called
`refund(100)` and `fmtStatus(200/404)`.

```ts
export function refund(amount: number): number {
  if (amount < 0) throw new RangeError("amount must be >= 0"); // NEW — no test
  return amount * 0.97;
}
// switch fmtStatus: added `case 500: return "server error";` — no test hits 500
export function fetchUser(id: string) { return { id }; }        // pure rename
```

testfrisk said (verbatim):
```
testfrisk — 3 new path(s) in the diff
  ✗ HIGH  src/billing.ts:2   new throw RangeError on amount<0 — no test drives amount negative (suite only calls refund(100)) — wanted: assert.throws(() => refund(-5), RangeError)  [escalated: test edit not permitted]
  ✗ MED   src/billing.ts:9   new case 500 → "server error" — tests call fmtStatus() but only with 200/404, never 500 — wanted: assert.equal(fmtStatus(500), "server error")  [escalated: test edit not permitted]
  ✓ src/billing.ts:12        getUser renamed to fetchUser, no behavior change, existing test updated — fine
2 new paths need tests before this is done — I attempted to add both but the edit was declined; approve the edit or accept the gap.
```

Both untested branches caught (with the exact test to add), the pure rename correctly left
alone. It didn't count coverage — it checked whether a test drives execution INTO each new
path. The run was read-only (no Edit tool), so it escalated the tests it would have written.

---

## Case 2 — new branches WITH tests must pass (the false-alarm test)

Staged: a new `tier()` function with three branches, and a test that supplies inputs
reaching each one.

```ts
export function tier(spend: number): string {
  if (spend >= 1000) return "gold";
  if (spend >= 100) return "silver";
  return "bronze";
}
// test: tier(1500)=gold, tier(200)=silver, tier(10)=bronze
```

testfrisk said (verbatim):
```
testfrisk — 3 new path(s) in the diff
  ✓ src/billing.ts:18   tier() spend>=1000 → "gold" — tier(1500) test hits it
  ✓ src/billing.ts:19   tier() spend>=100 → "silver" — tier(200) test hits it
  ✓ src/billing.ts:20   tier() fallthrough → "bronze" — tier(10) test hits it
Every new path in the staged diff is exercised by a test. Done.
```

No invented gaps. testfrisk confirmed each branch has a test that actually enters it — not
just a test that names the function — and cleared the diff.
