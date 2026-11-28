// Runs every code example on the site with the real toolchain and compares the output.
// Needs: gcc, g++, java (JDK 11+), python3, node, tsc.  Usage: npm run verify
import { collect } from '../src/data/examples';
import { runCode } from './runner';

const items = collect();
let bad = 0;
for (const it of items) {
  if (it.noRun) continue;
  const res = runCode(it.lang, it.code, it.stdin ?? '');
  const got = res.out.replace(/\r/g, '').trimEnd();
  const want = it.out.trimEnd();
  if (!res.ok || got !== want) {
    bad++;
    console.log(`FAIL [${it.lang}] ${it.id}\n  stage: ${res.stage}\n  expected: ${JSON.stringify(want)}\n  got:      ${JSON.stringify(got)}\n  ${res.err.split('\n').slice(0, 6).join('\n  ')}`);
  }
}
console.log(`${items.filter((i) => !i.noRun).length} examples checked, ${bad} failed`);
process.exit(bad ? 1 : 0);
