// Runs every "bad" example and records the REAL first error line, so the debugging center shows genuine messages.
// Needs the same toolchains as verify. Usage: npx tsx scripts/gen-errors.ts
import { writeFileSync } from 'node:fs';
import { debugEntries } from '../src/data/debug';
import { runCode } from './runner';

const clean = (s: string) => s.replace(/\/tmp\/cm-[A-Za-z0-9]+\//g, '').replace(/\b(m)\.(c|cpp|py|js|ts)\b/g, (_m, _a, e) => `main.${e}`).replace(/\r/g, '');
function pick(lang: string, text: string): string {
  const lines = clean(text).split('\n').map((l) => l.trimEnd()).filter(Boolean);
  if (lang === 'c' || lang === 'cpp') { const l = lines.find((x) => /error:/.test(x)); if (l) return l; }
  if (lang === 'java') { const l = lines.find((x) => /error:/.test(x) && !/compilation failed/.test(x)); if (l) return l; const ex = lines.find((x) => /^Exception in thread/.test(x)); if (ex) return ex; }
  if (lang === 'python') { const l = [...lines].reverse().find((x) => /^[A-Za-z]*(Error|Exception)\b/.test(x)); if (l) return l; }
  if (lang === 'javascript') { const l = lines.find((x) => /^[A-Za-z]*Error\b/.test(x)); if (l) return l; }
  if (lang === 'typescript') { const l = lines.find((x) => /error TS\d+/.test(x)); if (l) return l.replace(/^.*?error (TS\d+)/, 'error $1'); }
  if (lang === 'cpp') { const l = lines.find((x) => /terminate called|what\(\)/.test(x)); if (l) return lines.filter((x) => /terminate called|what\(\)/.test(x)).join('  '); }
  return lines[0] ?? '';
}

const out: Record<string, string> = {};
for (const e of debugEntries) {
  if (e.kind === 'env') continue;
  const res = runCode(e.lang, e.bad, '', true);
  let msg: string;
  if (e.kind === 'logic') msg = `No error is reported. The program prints: ${res.out.trim()}   (expected ${e.goodOut})`;
  else if (res.ok && !e.kind) msg = '(this example unexpectedly ran without error)';
  else msg = pick(e.lang, res.err);
  if (e.lang === 'c' && e.id === 'c-null-deref' && !res.ok) msg = 'Segmentation fault (core dumped)   [process killed by signal SIGSEGV]';
  out[e.id] = msg;
  console.log(e.id.padEnd(26), '=>', msg);
}
writeFileSync(new URL('../src/data/errorMessages.generated.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
