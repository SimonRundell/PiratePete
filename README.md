# Pirate Pete's Python Programming Quest

A fully client-side runner for *The Quest for Pirate Pete's Python
Programming Treasure*, built for beginning Python students (GCSE and
similar). The bundled notebook loads automatically, students edit and run
each puzzle's Python cells, and the "checking progress" quizzes that call
`input()` are answered through an inline answer box. All Python runs in the
browser via [Pyodide](https://pyodide.org/) (CPython compiled to
WebAssembly). Nothing is stored on a server.

## Features

- Loads the bundled quest notebook on open — no upload step
- Markdown cells render the story/objective text for each puzzle
- Code cells are editable (CodeMirror with Python highlighting)
- Run a single cell (button or Shift+Enter) or Run all cells
- `input()` works: cells that call it (used throughout the quest's
  "checking progress" steps) pause and show an inline answer box, then
  resume once answered — no need to hardcode values
- Packages such as numpy and matplotlib are fetched automatically from the
  Pyodide CDN when a cell imports them; matplotlib figures render as images
- Progress (cell edits and outputs) auto-saves to the browser's
  localStorage, so a refresh doesn't lose work
- Download the current state as a `.ipynb` to hand in or keep
- Restart kernel button recovers from infinite loops
- Deploys as static files: no PHP, no database, no server-side compute

## Development

```
npm install
npm run dev
```

## Configuration

`public/.config.json`:

| Key          | Purpose                                             |
| ------------ | ---------------------------------------------------- |
| `appTitle`   | Name shown in the toolbar                             |
| `pyodideUrl` | Base CDN URL for the Pyodide distribution             |
| `notebook`   | Path (under public/) of the bundled quest notebook    |

## Deployment

```
npm run build
```

Upload the contents of `dist/` to any static host (this project targets
Hostinger). An internet connection is still required at runtime for the
first Pyodide download (about 10 MB, cached by the browser afterwards).

## How input() works without a real terminal

CPython's `input()` blocks synchronously, which a single-threaded web
worker can't do without `SharedArrayBuffer` and the cross-origin isolation
headers that come with it. Instead, each cell's source is rewritten at run
time so bare `input(...)` calls become `(await input(...))`, and Python's
`input` is replaced with an `async` function that awaits a JS `Promise`
resolved once the student answers the inline prompt. The cell then runs via
`runPythonAsync`, which supports top-level `await`. No special server
headers are needed, so this works the same in development and once
deployed.

## Known limits

- Stopping a running cell means restarting the kernel (variables are lost)
- No server-side saving by design; students can download a `.ipynb` copy
  of their work, and the browser auto-saves progress locally, but clearing
  site data loses it

## License

Creative Commons BY-NC-SA 4.0 — see [LICENSE](LICENSE).
