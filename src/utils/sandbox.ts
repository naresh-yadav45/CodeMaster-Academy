// Runs JavaScript inside a sandboxed iframe (sandbox="allow-scripts", no same-origin access).
// The iframe is removed after a timeout, so an infinite loop cannot freeze the page.
export interface RunOutput { out: string; error?: string }

export function runJavaScript(code: string, stdin: string, timeoutMs = 4000): Promise<RunOutput> {
  return new Promise((resolve) => {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.style.display = 'none';
    const lines: string[] = [];
    let settled = false;
    const finish = (r: RunOutput) => { if (settled) return; settled = true; window.removeEventListener('message', onMsg); clearTimeout(timer); iframe.remove(); resolve(r); };
    const onMsg = (e: MessageEvent) => {
      if (e.source !== iframe.contentWindow || !e.data || e.data.__cm !== true) return;
      if (e.data.type === 'log') lines.push(e.data.text);
      if (e.data.type === 'done') finish({ out: lines.join('\n'), error: e.data.error });
    };
    window.addEventListener('message', onMsg);
    const timer = setTimeout(() => finish({ out: lines.join('\n'), error: `Stopped after ${timeoutMs / 1000} seconds. The code may contain an infinite loop.` }), timeoutMs);
    const payload = JSON.stringify({ code, stdin }).replace(/</g, '\\u003c');
    iframe.srcdoc = `<!doctype html><script>
      const P = ${payload};
      const send = (m) => parent.postMessage(Object.assign({ __cm: true }, m), '*');
      const fmt = (v) => typeof v === 'string' ? v : (v !== null && typeof v === 'object') ? (() => { try { return JSON.stringify(v); } catch (e) { return String(v); } })() : String(v);
      const log = (...a) => send({ type: 'log', text: a.map(fmt).join(' ') });
      console.log = log; console.info = log; console.warn = log; console.error = log;
      const input = P.stdin.split('\\n'); let ip = 0;
      const readLine = () => (ip < input.length ? input[ip++] : null);
      window.prompt = readLine;
      (async () => {
        try { const AF = Object.getPrototypeOf(async function(){}).constructor; await new AF('readLine', P.code)(readLine); send({ type: 'done' }); }
        catch (e) { send({ type: 'done', error: (e && e.name ? e.name + ': ' : '') + (e && e.message ? e.message : String(e)) }); }
      })();
    <\/script>`;
    document.body.appendChild(iframe);
  });
}

export async function transpileTypeScript(code: string): Promise<{ js: string; errors: string[] }> {
  const ts = (await import('typescript')).default;
  const res = ts.transpileModule(code, { reportDiagnostics: true, compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, strict: true } });
  const errors = (res.diagnostics ?? []).map((d) => {
    const msg = ts.flattenDiagnosticMessageText(d.messageText, '\n');
    if (d.file && d.start !== undefined) { const { line, character } = d.file.getLineAndCharacterOfPosition(d.start); return `Line ${line + 1}:${character + 1} - ${msg}`; }
    return msg;
  });
  return { js: res.outputText, errors };
}
