# CodeMaster Academy

Learn Programming. Visualize Logic. Build Real Skills.
**Designed & Developed by Naresh Yadav** · https://github.com/naresh-yadav45

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
npm run verify     # runs EVERY code example with the real toolchain and compares output
```

`npm run verify` needs gcc, g++, a JDK (11+), python3, node and tsc on your PATH.
The site uses HashRouter, so `dist/` works on any static host. Do not open dist/index.html with file://.

## How the content is organised

- `src/data/outline.ts`   full planned curriculum for each language (every topic from the brief plus extras)
- `src/data/topics-*.ts`  written lessons (19-section format). A topic is "written" when it exists here and its title matches an outline entry
- `src/data/dsa.ts`, `compare.ts`, `debug.ts`, `knowledge.ts`, `videos.ts`, `tools.ts`  other content, all plain data
- `src/utils/gitSim`-style logic is not used here; `src/utils/sandbox.ts` runs JavaScript in a sandboxed iframe
- `scripts/gen-errors.ts` re-runs the incorrect examples and rewrites `errorMessages.generated.json` with real messages

Add a lesson: append `mk('<lang>', {...})` to a `topics-<lang>.ts` file using a title that already appears in `outline.ts`,
then run `npm run verify`. Add a video: append one entry to `videos.ts` (the UI needs no change).

## Honest limitations

- Not every planned topic has a lesson yet. Planned topics are listed in the curriculum and clearly marked "not written yet".
- Live execution exists only for JavaScript and TypeScript (browser sandbox; TypeScript is transpiled, not type-checked, in the browser).
  C, C++, Java and Python show recorded output because safe execution needs a server sandbox.
- Visualizer traces are authored; they do not execute arbitrary user code.
- Official-documentation links were not re-checked against the live sites during development (no access to those hosts).
- Video IDs were matched to public pages naming the exact YouTube ID. Their continued availability is up to YouTube.
