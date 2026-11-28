import { useMemo, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { tools } from '../data/tools';
import { CopyButton, Empty, Page, PageHead } from '../components/shared';

const Field = ({ id, label, value, set, rows = 8, ph = '', mono = true }: { id: string; label: string; value: string; set: (v: string) => void; rows?: number; ph?: string; mono?: boolean }) => (
  <div><label htmlFor={id} className="mb-1 block text-sm font-bold">{label}</label><textarea id={id} rows={rows} className={`input ${mono ? 'font-mono' : ''}`} value={value} onChange={(e) => set(e.target.value)} placeholder={ph} spellCheck={false} /></div>
);
const Result = ({ label = 'Result', text, error }: { label?: string; text: string; error?: string }) => (
  <div><div className="mb-1 flex items-center justify-between"><span className="text-sm font-bold">{label}</span>{text && !error && <CopyButton text={text} dark={false} />}</div>
    {error ? <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-bad">{error}</p> : <pre className="min-h-[5rem] overflow-auto whitespace-pre-wrap rounded-md border border-line bg-soft p-3 font-mono text-[13px]">{text || <span className="text-slate-400">The result appears here.</span>}</pre>}</div>
);
const Box = ({ children }: { children: ReactNode }) => <div className="grid gap-4 lg:grid-cols-2">{children}</div>;

function position(msg: string, text: string): string {
  const m = msg.match(/position (\d+)/); if (!m) return msg;
  const p = Number(m[1]); const before = text.slice(0, p).split('\n'); return `${msg} (line ${before.length}, column ${before[before.length - 1].length + 1})`;
}
function JsonTool({ mode }: { mode: 'format' | 'validate' }) {
  const [t, setT] = useState('{"name":"Asha","skills":["C","Python"],"active":true}'); const [ind, setInd] = useState(2); const [min, setMin] = useState(false);
  const r = useMemo(() => { try { const v = JSON.parse(t); return { text: min ? JSON.stringify(v) : JSON.stringify(v, null, ind), ok: true, error: '' }; } catch (e) { return { text: '', ok: false, error: position((e as Error).message, t) }; } }, [t, ind, min]);
  return <><Box><Field id="j" label="JSON input" value={t} set={setT} rows={10} />
    {mode === 'format' ? <div className="space-y-3"><div className="flex flex-wrap items-center gap-3 text-sm"><label>Indent <select className="input !w-auto" value={ind} onChange={(e) => setInd(Number(e.target.value))}><option value={2}>2 spaces</option><option value={4}>4 spaces</option></select></label><label className="flex items-center gap-2"><input type="checkbox" checked={min} onChange={(e) => setMin(e.target.checked)} /> Minify</label></div><Result text={r.text} error={r.error} label={min ? 'Minified JSON' : 'Formatted JSON'} /></div>
      : <div className="space-y-3"><p className={`rounded-md border p-4 text-sm font-semibold ${r.ok ? 'border-emerald-200 bg-emerald-50 text-ok' : 'border-red-200 bg-red-50 text-bad'}`} role="status">{t.trim() === '' ? 'Paste some JSON to validate.' : r.ok ? 'Valid JSON.' : 'Invalid JSON: ' + r.error}</p><p className="text-sm text-muted">Uses the browser's JSON.parse, so it follows the JSON standard (no comments, no trailing commas, double-quoted keys).</p></div>}
  </Box></>;
}
function Base64Tool() {
  const [t, setT] = useState('Hello, CodeMaster! नमस्ते'); const [dec, setDec] = useState(false);
  const r = useMemo(() => { try { if (!dec) { const bytes = new TextEncoder().encode(t); let s = ''; bytes.forEach((b) => { s += String.fromCharCode(b); }); return { text: btoa(s), error: '' }; } const bin = atob(t.trim()); const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0)); return { text: new TextDecoder('utf-8', { fatal: true }).decode(bytes), error: '' }; } catch { return { text: '', error: dec ? 'Not valid Base64 (or the bytes are not valid UTF-8 text).' : 'Could not encode this text.' }; } }, [t, dec]);
  return <><div className="mb-3 flex gap-2"><button className={`chip ${!dec ? 'chip-on' : ''}`} onClick={() => setDec(false)}>Encode</button><button className={`chip ${dec ? 'chip-on' : ''}`} onClick={() => setDec(true)}>Decode</button></div><Box><Field id="b" label={dec ? 'Base64 input' : 'Text input'} value={t} set={setT} /><Result text={r.text} error={r.error} /></Box></>;
}
function UrlTool() {
  const [t, setT] = useState('name=Asha Yadav&city=Jaipur/Rajasthan'); const [dec, setDec] = useState(false); const [full, setFull] = useState(false);
  const r = useMemo(() => { try { return { text: dec ? (full ? decodeURI(t) : decodeURIComponent(t)) : (full ? encodeURI(t) : encodeURIComponent(t)), error: '' }; } catch { return { text: '', error: 'Malformed percent-encoding (for example a lone % sign).' }; } }, [t, dec, full]);
  return <><div className="mb-3 flex flex-wrap gap-2"><button className={`chip ${!dec ? 'chip-on' : ''}`} onClick={() => setDec(false)}>Encode</button><button className={`chip ${dec ? 'chip-on' : ''}`} onClick={() => setDec(true)}>Decode</button><label className="ml-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={full} onChange={(e) => setFull(e.target.checked)} /> Whole URL (keep : / ? &amp; =)</label></div><Box><Field id="u" label="Input" value={t} set={setT} rows={6} /><Result text={r.text} error={r.error} /></Box></>;
}
function RegexTool() {
  const [p, setP] = useState('(\\w+)@(\\w+)\\.com'); const [f, setF] = useState('g'); const [t, setT] = useState('write to asha@example.com or ravi@test.com');
  const r = useMemo(() => { try { const re = new RegExp(p, f.includes('g') ? f : f + 'g'); const ms = [...t.matchAll(re)]; let out: ReactNode[] = []; let last = 0; ms.forEach((m, i) => { if (m[0] === '') return; out.push(t.slice(last, m.index)); out.push(<mark key={i} className="rounded bg-yellow-200 px-0.5">{m[0]}</mark>); last = (m.index ?? 0) + m[0].length; }); out.push(t.slice(last)); return { ms, out, error: '' }; } catch (e) { return { ms: [], out: [], error: (e as Error).message }; } }, [p, f, t]);
  return <div className="space-y-4"><div className="grid gap-3 sm:grid-cols-[1fr_8rem]"><div><label htmlFor="rp" className="mb-1 block text-sm font-bold">Pattern</label><input id="rp" className="input font-mono" value={p} onChange={(e) => setP(e.target.value)} /></div><div><label htmlFor="rf" className="mb-1 block text-sm font-bold">Flags</label><input id="rf" className="input font-mono" value={f} onChange={(e) => setF(e.target.value.replace(/[^gimsuy]/g, ''))} /></div></div>
    <Field id="rt" label="Test string" value={t} set={setT} rows={5} />
    {r.error ? <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-bad">Invalid pattern: {r.error}</p> : <>
      <div><p className="mb-1 text-sm font-bold">Matches highlighted ({r.ms.length})</p><pre className="whitespace-pre-wrap rounded-md border border-line bg-soft p-3 font-mono text-[13px]">{r.out}</pre></div>
      {r.ms.length > 0 && <div className="table-wrap"><table><thead><tr><th>#</th><th>Match</th><th>Index</th><th>Groups</th></tr></thead><tbody>{r.ms.map((m, i) => <tr key={i}><td>{i + 1}</td><td className="font-mono">{m[0]}</td><td>{m.index}</td><td className="font-mono">{m.slice(1).map((g, k) => `$${k + 1}=${g ?? 'undefined'}`).join('  ') || '-'}</td></tr>)}</tbody></table></div>}</>}
    <p className="text-xs text-muted">JavaScript regular-expression syntax (ECMAScript). Other languages differ in details such as lookbehind and named groups.</p></div>;
}
function DiffTool() {
  const [a, setA] = useState('one\ntwo\nthree'); const [b, setB] = useState('one\n2\nthree\nfour');
  const rows = useMemo(() => {
    const x = a.split('\n'), y = b.split('\n'); const dp = Array.from({ length: x.length + 1 }, () => new Array<number>(y.length + 1).fill(0));
    for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--) dp[i][j] = x[i] === y[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const out: { t: '=' | '-' | '+'; s: string }[] = []; let i = 0, j = 0;
    while (i < x.length && j < y.length) { if (x[i] === y[j]) { out.push({ t: '=', s: x[i] }); i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) out.push({ t: '-', s: x[i++] }); else out.push({ t: '+', s: y[j++] }); }
    while (i < x.length) out.push({ t: '-', s: x[i++] }); while (j < y.length) out.push({ t: '+', s: y[j++] }); return out;
  }, [a, b]);
  return <div className="space-y-4"><Box><Field id="da" label="Original" value={a} set={setA} rows={7} /><Field id="db" label="Changed" value={b} set={setB} rows={7} /></Box>
    <div><p className="mb-1 text-sm font-bold">Differences: {rows.filter((r) => r.t === '+').length} added, {rows.filter((r) => r.t === '-').length} removed</p><pre className="overflow-auto rounded-md border border-line font-mono text-[13px]">{rows.map((r, i) => <div key={i} className={r.t === '+' ? 'bg-emerald-50 text-ok' : r.t === '-' ? 'bg-red-50 text-bad' : ''}>{`${r.t === '=' ? ' ' : r.t} ${r.s}`}</div>)}</pre></div></div>;
}
function CounterTool({ mode }: { mode: 'chars' | 'words' }) {
  const [t, setT] = useState('CodeMaster Academy teaches programming.\nPractice a little every day.');
  const words = t.trim() ? t.trim().split(/\s+/) : []; const sentences = (t.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? []).filter((s) => s.trim()).length;
  const stats: [string, string | number][] = mode === 'chars'
    ? [['Characters', [...t].length], ['Without spaces', [...t.replace(/\s/g, '')].length], ['Lines', t ? t.split('\n').length : 0], ['UTF-8 bytes', new TextEncoder().encode(t).length]]
    : [['Words', words.length], ['Unique words', new Set(words.map((w) => w.toLowerCase().replace(/[^\p{L}\p{N}']/gu, ''))).size], ['Sentences', sentences], ['Paragraphs', t.split(/\n\s*\n/).filter((p) => p.trim()).length], ['Reading time', `${Math.max(words.length ? 1 : 0, Math.ceil(words.length / 200))} min (200 wpm)`]];
  return <div className="space-y-4"><Field id="c" label="Text" value={t} set={setT} rows={9} mono={false} /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([k, v]) => <div key={k} className="card p-4"><p className="text-xs text-muted">{k}</p><p className="mt-1 text-xl font-extrabold">{v}</p></div>)}</div></div>;
}
function TimeTool() {
  const [n, setN] = useState(String(Math.floor(Date.now() / 1000))); const [d, setD] = useState('2026-01-01T00:00');
  const num = Number(n); const ms = Math.abs(num) > 99999999999 ? num : num * 1000; const dt = new Date(ms);
  const valid = n.trim() !== '' && Number.isFinite(num) && !Number.isNaN(dt.getTime());
  const dd = new Date(d);
  return <div className="grid gap-6 lg:grid-cols-2"><div className="space-y-3"><label htmlFor="ts" className="block text-sm font-bold">Unix timestamp (seconds, or milliseconds if 12+ digits)</label><div className="flex gap-2"><input id="ts" className="input font-mono" value={n} onChange={(e) => setN(e.target.value)} /><button className="btn-ghost" onClick={() => setN(String(Math.floor(Date.now() / 1000)))}>Now</button></div>
    {valid ? <Result label="Converted" text={`ISO 8601 (UTC): ${dt.toISOString()}\nUTC:            ${dt.toUTCString()}\nYour local:     ${dt.toString()}`} /> : <Result text="" error="Enter a valid number." />}</div>
    <div className="space-y-3"><label htmlFor="dd" className="block text-sm font-bold">Date and time (your local time zone)</label><input id="dd" type="datetime-local" className="input" value={d} onChange={(e) => setD(e.target.value)} />{Number.isNaN(dd.getTime()) ? <Result text="" error="Choose a valid date." /> : <Result label="Converted" text={`Unix seconds:      ${Math.floor(dd.getTime() / 1000)}\nUnix milliseconds: ${dd.getTime()}\nISO 8601 (UTC):    ${dd.toISOString()}`} />}</div></div>;
}
function NumberTool() {
  const [v, setV] = useState('255'); const [base, setBase] = useState(10);
  const r = useMemo(() => {
    const s = v.trim().toLowerCase().replace(/^0[xbo]/, ''); const digits = '0123456789abcdef'.slice(0, base);
    if (!s) return { error: 'Enter a number.' } as const; if ([...s].some((c) => !digits.includes(c))) return { error: `Not a valid base-${base} number. Allowed digits: ${digits.toUpperCase().split('').join(' ')}` } as const;
    let n = 0n; for (const c of s) n = n * BigInt(base) + BigInt(digits.indexOf(c)); return { n } as const;
  }, [v, base]);
  return <div className="space-y-4"><div className="grid gap-3 sm:grid-cols-[1fr_12rem]"><div><label htmlFor="nv" className="mb-1 block text-sm font-bold">Number</label><input id="nv" className="input font-mono" value={v} onChange={(e) => setV(e.target.value)} /></div><div><label htmlFor="nb" className="mb-1 block text-sm font-bold">Input base</label><select id="nb" className="input" value={base} onChange={(e) => setBase(Number(e.target.value))}><option value={2}>Binary (2)</option><option value={8}>Octal (8)</option><option value={10}>Decimal (10)</option><option value={16}>Hexadecimal (16)</option></select></div></div>
    {'error' in r ? <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-bad">{r.error}</p> : <div className="grid gap-3 sm:grid-cols-2">{([['Binary', 2], ['Octal', 8], ['Decimal', 10], ['Hexadecimal', 16]] as const).map(([k, b]) => <div key={k} className="card p-4"><div className="flex items-center justify-between"><p className="text-xs text-muted">{k}</p><CopyButton dark={false} text={r.n.toString(b).toUpperCase()} /></div><p className="mt-1 break-all font-mono text-lg font-bold">{r.n.toString(b).toUpperCase()}</p></div>)}</div>}
    <p className="text-xs text-muted">Non-negative integers of any size (BigInt). A leading 0x, 0b or 0o prefix is accepted.</p></div>;
}
const hex2rgb = (h: string) => { const m = h.trim().replace('#', '').match(/^([0-9a-f]{3}|[0-9a-f]{6})$/i); if (!m) return null; let s = m[1]; if (s.length === 3) s = s.split('').map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16)) as [number, number, number]; };
const rgb2hsl = ([r, g, b]: number[]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [Math.round(h), Math.round(s * 100), Math.round(l * 100)]; };
function ColorTool() {
  const [h, setH] = useState('#1D4ED8'); const rgb = hex2rgb(h); const [rr, setR] = useState('29,78,216');
  const fromRgb = rr.split(',').map((x) => Number(x.trim())); const okRgb = fromRgb.length === 3 && fromRgb.every((x) => Number.isInteger(x) && x >= 0 && x <= 255);
  const hexOut = okRgb ? '#' + fromRgb.map((x) => x.toString(16).padStart(2, '0')).join('').toUpperCase() : '';
  return <div className="grid gap-6 lg:grid-cols-2"><div className="space-y-3"><label htmlFor="ch" className="block text-sm font-bold">HEX color</label><div className="flex gap-2"><input id="ch" className="input font-mono" value={h} onChange={(e) => setH(e.target.value)} />{rgb && <span className="h-10 w-12 shrink-0 rounded-md border border-line" style={{ background: `rgb(${rgb.join(',')})` }} aria-hidden />}</div>
    {rgb ? <Result text={`rgb(${rgb.join(', ')})\nhsl(${rgb2hsl(rgb)[0]}, ${rgb2hsl(rgb)[1]}%, ${rgb2hsl(rgb)[2]}%)`} /> : <Result text="" error="Enter a 3 or 6 digit hex color such as #1D4ED8." />}</div>
    <div className="space-y-3"><label htmlFor="cr" className="block text-sm font-bold">RGB (r,g,b from 0 to 255)</label><div className="flex gap-2"><input id="cr" className="input font-mono" value={rr} onChange={(e) => setR(e.target.value)} />{okRgb && <span className="h-10 w-12 shrink-0 rounded-md border border-line" style={{ background: `rgb(${fromRgb.join(',')})` }} aria-hidden />}</div>
    {okRgb ? <Result text={`${hexOut}\nhsl(${rgb2hsl(fromRgb)[0]}, ${rgb2hsl(fromRgb)[1]}%, ${rgb2hsl(fromRgb)[2]}%)`} /> : <Result text="" error="Enter three whole numbers between 0 and 255, separated by commas." />}</div></div>;
}
const NAMED: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', copy: '©', reg: '®', hellip: '…', mdash: '—', ndash: '–', euro: '€' };
function EntityTool() {
  const [t, setT] = useState('<p class="note">Fish & Chips © 2026</p>'); const [un, setUn] = useState(false);
  const text = un ? t.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => { if (e[0] === '#') { const cp = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); try { return String.fromCodePoint(cp); } catch { return m; } } return NAMED[e.toLowerCase()] ?? m; }) : t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
  return <><div className="mb-3 flex gap-2"><button className={`chip ${!un ? 'chip-on' : ''}`} onClick={() => setUn(false)}>Escape</button><button className={`chip ${un ? 'chip-on' : ''}`} onClick={() => setUn(true)}>Unescape</button></div><Box><Field id="e" label="Input" value={t} set={setT} /><Result text={text} /></Box><p className="mt-2 text-xs text-muted">Escaping covers & &lt; &gt; &quot; and the apostrophe. Unescaping handles numeric entities and a short list of common named ones (amp, lt, gt, quot, apos, nbsp, copy, reg, hellip, mdash, ndash, euro); other names are left unchanged.</p></>;
}
const e = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function md(src: string): string {
  const inline = (s: string) => e(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer noopener">$1</a>');
  const out: string[] = []; let list: 'ul' | 'ol' | null = null; let code = false; let para: string[] = [];
  const flush = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } }; const close = () => { if (list) { out.push(`</${list}>`); list = null; } };
  for (const line of src.split('\n')) {
    if (line.startsWith('```')) { flush(); close(); out.push(code ? '</pre>' : '<pre>'); code = !code; continue; }
    if (code) { out.push(e(line) + '\n'); continue; }
    let m;
    if ((m = line.match(/^(#{1,6})\s+(.*)/))) { flush(); close(); out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); }
    else if ((m = line.match(/^\s*[-*]\s+(.*)/))) { flush(); if (list !== 'ul') { close(); out.push('<ul>'); list = 'ul'; } out.push(`<li>${inline(m[1])}</li>`); }
    else if ((m = line.match(/^\s*\d+\.\s+(.*)/))) { flush(); if (list !== 'ol') { close(); out.push('<ol>'); list = 'ol'; } out.push(`<li>${inline(m[1])}</li>`); }
    else if ((m = line.match(/^>\s?(.*)/))) { flush(); close(); out.push(`<blockquote>${inline(m[1])}</blockquote>`); }
    else if (!line.trim()) { flush(); close(); } else para.push(line.trim());
  }
  flush(); close(); if (code) out.push('</pre>'); return out.join('\n');
}
function MarkdownTool() {
  const [t, setT] = useState('# Hello\n\nWrite **bold**, *italic* and `code`.\n\n- item one\n- item two\n\n[CodeMaster](https://example.com)');
  return <Box><Field id="m" label="Markdown" value={t} set={setT} rows={14} /><div><p className="mb-1 text-sm font-bold">Preview</p><div className="min-h-[14rem] rounded-md border border-line p-4 text-sm leading-relaxed [&_a]:text-brand [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-soft [&_code]:px-1 [&_h1]:mb-2 [&_h1]:text-2xl [&_h1]:font-extrabold [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:font-bold [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-3 [&_pre]:overflow-auto [&_pre]:rounded [&_pre]:bg-soft [&_pre]:p-3 [&_ul]:list-disc [&_ul]:pl-5" dangerouslySetInnerHTML={{ __html: md(t) }} /><p className="mt-2 text-xs text-muted">A small Markdown subset: headings, bold, italic, code, lists, quotes, links. HTML in the input is escaped, not rendered.</p></div></Box>;
}
function FormatTool() {
  const [lang, setLang] = useState('javascript'); const [size, setSize] = useState('2');
  const [t, setT] = useState('function sum(a,b){\nif(a>b){\nreturn a+b;\n}\nreturn b;\n}');
  const text = useMemo(() => {
    const unit = size === 'tab' ? '\t' : ' '.repeat(Number(size)); let depth = 0;
    return t.split('\n').map((raw) => { const l = raw.trim(); if (!l) return ''; const stripped = l.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*$/g, ''); const lead = stripped.match(/^[}\])]+/)?.[0].length ?? 0; const d = Math.max(0, depth - lead); const line = unit.repeat(d) + l; depth = Math.max(0, depth + (stripped.match(/[{[(]/g)?.length ?? 0) - (stripped.match(/[}\])]/g)?.length ?? 0)); return line; }).join('\n');
  }, [t, size]);
  return <><div className="mb-3 flex flex-wrap items-center gap-3 text-sm"><label>Language <select className="input !w-auto" value={lang} onChange={(e) => setLang(e.target.value)}>{['c', 'cpp', 'java', 'javascript', 'typescript', 'json'].map((l) => <option key={l}>{l}</option>)}</select></label><label>Indent <select className="input !w-auto" value={size} onChange={(e) => setSize(e.target.value)}><option value="2">2 spaces</option><option value="4">4 spaces</option><option value="tab">Tab</option></select></label></div><Box><Field id="f" label="Code" value={t} set={setT} rows={12} /><Result text={text} label={`Re-indented ${lang}`} /></Box><p className="mt-2 text-xs text-muted">A simple brace-based re-indenter: it fixes indentation and trailing whitespace but does not wrap long lines or reorder code. Python is not supported because its indentation is part of its meaning.</p></>;
}

const registry: Record<string, ReactNode> = {
  'code-formatter': <FormatTool />, 'json-formatter': <JsonTool mode="format" />, 'json-validator': <JsonTool mode="validate" />, base64: <Base64Tool />, url: <UrlTool />, regex: <RegexTool />, diff: <DiffTool />,
  'char-counter': <CounterTool mode="chars" />, 'word-counter': <CounterTool mode="words" />, timestamp: <TimeTool />, 'number-system': <NumberTool />, color: <ColorTool />, 'html-entities': <EntityTool />, markdown: <MarkdownTool />,
};
export default function Toolkit() {
  const { tool } = useParams(); const t = tools.find((x) => x.id === tool);
  if (!tool) return <Page><PageHead title="Developer toolkit" intro="Small utilities that run entirely in your browser. Nothing you type is sent anywhere." /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tools.map((x) => <Link key={x.id} to={`/toolkit/${x.id}`} className="card p-5 transition-colors hover:border-brand"><h2 className="font-extrabold">{x.name}</h2><p className="mt-1 text-sm text-muted">{x.desc}</p></Link>)}</div></Page>;
  if (!t) return <Page><Empty title="Tool not found" /></Page>;
  return <Page><nav className="mb-3 text-sm text-muted"><Link className="hover:text-brand" to="/toolkit">Developer toolkit</Link></nav><PageHead title={t.name} intro={t.desc} />{registry[t.id]}</Page>;
}
