import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

export type RunResult = { ok: boolean; out: string; err: string; stage: 'compile' | 'run' };
const sh = (cmd: string, args: string[], cwd: string, input?: string) =>
  spawnSync(cmd, args, { cwd, encoding: 'utf8', timeout: 30000, input, env: { ...process.env, JAVA_TOOL_OPTIONS: '' } });

export function runCode(lang: string, code: string, stdin = '', raw = false): RunResult {
  const dir = mkdtempSync(join(tmpdir(), 'cm-'));
  try {
    let r;
    if (lang === 'c' || lang === 'cpp') {
      const f = join(dir, lang === 'c' ? 'm.c' : 'm.cpp'); writeFileSync(f, code);
      const c = lang === 'c' ? sh('gcc', ['-std=c11', '-Wall', '-Wextra', f, '-o', join(dir, 'm'), '-lm'], dir) : sh('g++', ['-std=c++17', '-Wall', '-Wextra', f, '-o', join(dir, 'm')], dir);
      if (c.status !== 0) return { ok: false, out: '', err: c.stderr, stage: 'compile' };
      if (!raw && c.stderr.trim()) return { ok: false, out: '', err: 'WARNINGS:\n' + c.stderr, stage: 'compile' };
      r = sh(join(dir, 'm'), [], dir, stdin);
      if (r.status === null) return { ok: false, out: r.stdout, err: r.stderr + '\nsignal ' + r.signal, stage: 'run' };
    } else if (lang === 'java') {
      writeFileSync(join(dir, 'Main.java'), code);
      r = sh('java', ['Main.java'], dir, stdin);
    } else if (lang === 'python') {
      writeFileSync(join(dir, 'm.py'), code); r = sh('python3', ['m.py'], dir, stdin);
    } else if (lang === 'javascript') {
      writeFileSync(join(dir, 'm.js'), code); r = sh('node', ['m.js'], dir, stdin);
    } else {
      writeFileSync(join(dir, 'm.ts'), code);
      const c = sh('tsc', ['--strict', '--target', 'ES2022', '--lib', 'ES2022,DOM', '--outDir', join(dir, 'o'), join(dir, 'm.ts')], dir);
      if (c.status !== 0) return { ok: false, out: '', err: c.stdout + c.stderr, stage: 'compile' };
      r = sh('node', [join(dir, 'o', 'm.js')], dir, stdin);
    }
    return { ok: r.status === 0, out: r.stdout, err: r.stderr, stage: 'run' };
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
