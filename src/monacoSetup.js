/**
 * monacoSetup.js
 * Bundles Monaco locally (no CDN) by wiring its worker through Vite's
 * native `?worker` import and pointing @monaco-editor/react's loader at
 * the npm-installed monaco-editor instance instead of its default CDN.
 * Python only needs the generic editor worker — it has no dedicated
 * language service worker like TypeScript/JSON/CSS/HTML do.
 * Must be imported once, before any <Editor> renders.
 */

import * as monaco from 'monaco-editor';
import EditorWorker from 'monaco-editor/editor/editor.worker?worker';
import { loader } from '@monaco-editor/react';

self.MonacoEnvironment = {
  getWorker() {
    return new EditorWorker();
  },
};

loader.config({ monaco });

if (import.meta.env.DEV) window.monaco = monaco;

// Two themes matching index.css's light/dark parchment tokens (Monaco
// themes can't reference CSS custom properties, so the hex values are
// duplicated here - keep in sync with index.css if the palette changes).
monaco.editor.defineTheme('pirate-light', {
  base: 'vs',
  inherit: true,
  rules: [],
  colors: {
    'editor.background': '#fbf5e6',
    'editor.foreground': '#2b1d0e',
    'editorLineNumber.foreground': '#b2a383',
    'editor.lineHighlightBackground': '#efe6cf',
  },
});

monaco.editor.defineTheme('pirate-dark', {
  base: 'vs-dark',
  inherit: true,
  rules: [],
  colors: {
    'editor.background': '#1d2e2a',
    'editor.foreground': '#ecdfc2',
    'editorLineNumber.foreground': '#6b5c47',
    'editor.lineHighlightBackground': '#223531',
  },
});

/** Resolve the Monaco theme name matching the current colour scheme. */
export function preferredMonacoTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'pirate-dark' : 'pirate-light';
}
