/**
 * pyodide-worker.js
 * Web worker that hosts the Pyodide (CPython on WebAssembly) runtime.
 * Kept as a classic worker in /public so importScripts() can pull Pyodide
 * from the CDN without any bundler involvement.
 *
 * Message protocol (worker <- main):
 *   { type: 'init', pyodideUrl }          - load the runtime
 *   { type: 'run',  id, code }            - execute one cell
 *   { type: 'input-response', value }     - answer to the current input() request
 *
 * Message protocol (worker -> main):
 *   { type: 'ready' }                                   - runtime loaded
 *   { type: 'init-error', message }                     - runtime failed to load
 *   { type: 'stream', id, name, text }                  - stdout/stderr chunk
 *   { type: 'input-request', id, prompt }                - cell is waiting on input()
 *   { type: 'done', id, result, images, error }         - cell finished
 *
 * input() support: CPython's input() blocks synchronously, which a single
 * -threaded worker can't do without SharedArrayBuffer. Instead, every cell's
 * source is rewritten so bare input(...) calls become (await input(...)),
 * and input() itself is a Python async function that awaits a JS Promise
 * resolved by the main thread's 'input-response' message. The cell then
 * runs via runPythonAsync, which allows top-level await.
 *
 * Licensed under CC BY-NC-SA 4.0.
 */

/* global loadPyodide, importScripts */

let pyodide = null;
let currentCellId = null;
let pendingInputResolve = null;

/** Python helper installed at init: grabs any open matplotlib figures as base64 PNGs. */
const GRAB_FIGS_PY = `
import sys as _pp_sys

def _pp_grab_figs():
    """Return open matplotlib figures as base64 PNG strings, then close them."""
    if 'matplotlib' not in _pp_sys.modules:
        return []
    import matplotlib.pyplot as _plt
    import io as _io
    import base64 as _b64
    grabbed = []
    for num in _plt.get_fignums():
        buf = _io.BytesIO()
        _plt.figure(num).savefig(buf, format='png', bbox_inches='tight', dpi=110)
        grabbed.append(_b64.b64encode(buf.getvalue()).decode('ascii'))
    _plt.close('all')
    return grabbed
`;

/** Python setup run once: headless matplotlib and an async input() bridged to the main thread. */
const SETUP_PY = `
import os
os.environ['MPLBACKEND'] = 'AGG'

import builtins
import js

async def _pp_input(prompt=''):
    value = await js.pp_request_input(str(prompt))
    return str(value)

builtins.input = _pp_input
`;

/**
 * Load Pyodide and install the Python-side helpers.
 * @param {string} pyodideUrl Base CDN URL ending in a slash.
 */
async function init(pyodideUrl) {
  try {
    importScripts(pyodideUrl + 'pyodide.js');
    pyodide = await loadPyodide({ indexURL: pyodideUrl });
    pyodide.runPython(SETUP_PY);
    pyodide.runPython(GRAB_FIGS_PY);
    self.postMessage({ type: 'ready' });
  } catch (err) {
    self.postMessage({ type: 'init-error', message: String(err) });
  }
}

/** Exposed to Python as js.pp_request_input; resolved by an 'input-response' message. */
self.pp_request_input = function pp_request_input(prompt) {
  return new Promise((resolve) => {
    pendingInputResolve = resolve;
    self.postMessage({ type: 'input-request', id: currentCellId, prompt });
  });
};

/**
 * Rewrite bare input(...) calls into (await input(...)) so a cell can be run
 * with runPythonAsync's top-level await support. Wrapping in parentheses
 * (rather than a plain `await input(...)` prefix) keeps chained calls such
 * as `input("x: ").lower()` correct: the whole call resolves to a string
 * before `.lower()` is applied, instead of being called on the coroutine.
 * @param {string} code
 * @returns {string}
 */
function patchInputCalls(code) {
  const callPattern = /\binput\s*\(/g;
  let result = '';
  let cursor = 0;
  let match;
  while ((match = callPattern.exec(code))) {
    const matchStart = match.index;
    const prevChar = matchStart > 0 ? code[matchStart - 1] : '';
    if (prevChar === '.') continue; // e.g. obj.input(...) - leave untouched

    const parenStart = matchStart + match[0].length - 1;
    let depth = 0;
    let inString = null;
    let j = parenStart;
    for (; j < code.length; j++) {
      const ch = code[j];
      if (inString) {
        if (ch === '\\') { j++; continue; }
        if (ch === inString) inString = null;
        continue;
      }
      if (ch === '"' || ch === "'") inString = ch;
      else if (ch === '(') depth++;
      else if (ch === ')') {
        depth--;
        if (depth === 0) break;
      }
    }
    const callEnd = j; // index of the matching ')'
    result += code.slice(cursor, matchStart) + `(await ${code.slice(matchStart, callEnd + 1)})`;
    cursor = callEnd + 1;
    callPattern.lastIndex = cursor;
  }
  result += code.slice(cursor);
  return result;
}

/**
 * Execute one cell of Python and report streams, figures and result.
 * @param {string} id   Cell id, echoed back so the UI can route output.
 * @param {string} code Python source to run.
 */
async function run(id, code) {
  currentCellId = id;
  const send = (name, text) => self.postMessage({ type: 'stream', id, name, text });
  pyodide.setStdout({ batched: (text) => send('stdout', text) });
  pyodide.setStderr({ batched: (text) => send('stderr', text) });

  let result = null;
  let error = null;
  let images = [];

  try {
    const patched = patchInputCalls(code);
    // Fetch any packages the cell imports (numpy, matplotlib, ...) from the CDN.
    await pyodide.loadPackagesFromImports(patched);
    const value = await pyodide.runPythonAsync(patched);
    if (value !== undefined) {
      // PyProxy values stringify via Python str(); primitives via String().
      result = String(value);
      if (value && typeof value.destroy === 'function') value.destroy();
    }
  } catch (err) {
    error = String(err.message || err);
  }

  try {
    const figs = pyodide.runPython('_pp_grab_figs()');
    images = figs.toJs();
    figs.destroy();
  } catch {
    images = [];
  }

  currentCellId = null;
  self.postMessage({ type: 'done', id, result, images, error });
}

self.onmessage = (event) => {
  const msg = event.data;
  if (msg.type === 'init') init(msg.pyodideUrl);
  else if (msg.type === 'run') run(msg.id, msg.code);
  else if (msg.type === 'input-response') {
    const resolve = pendingInputResolve;
    pendingInputResolve = null;
    resolve?.(msg.value);
  }
};
