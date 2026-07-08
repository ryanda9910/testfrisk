/**
 * Self-driving demo for the README recording (VHS). Key-free and deterministic —
 * replays a representative testfrisk run. Keep the report content faithful to the
 * real runs in CASES.md. Run: node examples/demo.mjs
 */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const C = {
  reset: "\x1b[0m", dim: "\x1b[2m", b: "\x1b[1m",
  green: "\x1b[38;5;42m", red: "\x1b[38;5;203m", yellow: "\x1b[38;5;221m",
  grey: "\x1b[90m", cyan: "\x1b[36m", plus: "\x1b[38;5;42m",
};
async function line(s = "", d = 55) { process.stdout.write(s + "\n"); await sleep(d); }
// stream char-by-char WITHOUT wrapping each char (that shreds ANSI escapes)
async function type(s, speed = 12) { for (const ch of s) { process.stdout.write(ch); await sleep(speed); } process.stdout.write(C.reset + "\n"); }

async function main() {
  await line(`${C.green}${C.b}  testfrisk${C.reset} ${C.dim}— no new branch ships untested${C.reset}\n`, 400);

  // 1) show the input the agent produced
  await type(`${C.cyan}$${C.reset} git diff --stat`, 22);
  await sleep(150);
  await line(`${C.plus}+ refund.ts | 3 +  (adds: if (amount<0) throw ...)${C.reset}`, 60);
  await line();

  // 2) run the skill
  await type(`${C.cyan}$${C.reset} ${C.b}/testfrisk${C.reset}`, 24);
  await sleep(300);
  await line(`${C.dim}  working…${C.reset}`, 600);
  await line();

  // 3) the report (keep faithful to CASES.md)
  await line(`${C.b}testfrisk${C.reset} ${C.dim}— 1 new path in the diff${C.reset}`, 250);
  await line(`  ${C.red}✗ HIGH${C.reset}  refund.ts:2  new throw on amount<0, no test reaches it ${C.green}→ wrote the test${C.reset}  ${C.green}[fixed]${C.reset}`, 320);
  await line(`  ${C.green}✓${C.reset} user.ts:3   getUser renamed, no behavior change — fine`, 320);
  await line(`  ${C.dim}(per-branch: a 90% suite says nothing about the if you just added)${C.reset}`, 250);
  await line(`${C.b}1 new branch was shipping with zero tests reaching it.${C.reset}`, 200);
  await line();
  await sleep(400);
  await line(`${C.green}  github.com/ryanda9910/testfrisk${C.reset}`, 100);
  await line();
}
main();
