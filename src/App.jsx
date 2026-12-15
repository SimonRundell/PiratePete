/**
 * App.jsx
 * Pirate Pete's Python Programming Quest — a client-side, one-puzzle-at-a-
 * time quest runner. Students read each puzzle, edit and run Python in
 * Monaco against Pyodide, and check their answer against the expected
 * output. Progress auto-saves to localStorage. Nothing is sent to a server.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import Toolbar from './components/Toolbar';
import QuestProgress from './components/QuestProgress';
import CodePuzzle from './components/CodePuzzle';
import GatePuzzle from './components/GatePuzzle';
import EndingScreen from './components/EndingScreen';
import ParchmentDialog from './components/ParchmentDialog';
import ConfirmDialog from './components/ConfirmDialog';
import { usePyodide } from './hooks/usePyodide';
import CMFloatAd from './cmFloatAd';
import { PUZZLES } from './data/puzzles';
import { checkOutput, stripAnsi } from './utils/checker';

/** Fallbacks used when .config.json is missing or unreadable. */
const DEFAULT_CONFIG = {
  appTitle: "Pirate Pete's Python Programming Quest",
  pyodideUrl: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
};

const AUTOSAVE_KEY = 'pirate-pete-quest-progress-v2';
const AUTOSAVE_DELAY_MS = 800;
const TOTAL_STEPS = PUZZLES.filter((p) => p.type !== 'ending').length;

/** Fresh per-puzzle state: starter code/outputs for code puzzles, empty answers for gate puzzles. */
function buildInitialPuzzleState() {
  const state = {};
  for (const p of PUZZLES) {
    if (p.type === 'code') {
      state[p.id] = { source: p.starterCode, outputs: [], hasRun: false, passed: false };
    } else if (p.type === 'gate') {
      state[p.id] = { gateValues: {}, passed: false };
    }
  }
  return state;
}

/** Merge a saved snapshot onto fresh defaults, keyed by puzzle id (not position). */
function restoreSavedState(raw) {
  try {
    const parsed = JSON.parse(raw);
    const perPuzzle = buildInitialPuzzleState();
    for (const id of Object.keys(parsed.perPuzzle || {})) {
      if (perPuzzle[id]) perPuzzle[id] = { ...perPuzzle[id], ...parsed.perPuzzle[id] };
    }
    return { currentIndex: parsed.currentIndex ?? 0, perPuzzle };
  } catch {
    return null;
  }
}

export default function App() {
  const [config, setConfig] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [perPuzzle, setPerPuzzle] = useState(buildInitialPuzzleState);
  const [busyPuzzleId, setBusyPuzzleId] = useState(null);
  const [dialog, setDialog] = useState(null); // { pass, message } | null
  const [confirmingReset, setConfirmingReset] = useState(false);

  const perPuzzleRef = useRef(perPuzzle);
  useEffect(() => {
    perPuzzleRef.current = perPuzzle;
  }, [perPuzzle]);

  // Live per-puzzle source, updated synchronously on every editor change so
  // a run can never see stale state (React commits lag behind fast input).
  const sourcesRef = useRef(new Map());
  const autosaveTimerRef = useRef(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}.config.json`)
      .then((res) => (res.ok ? res.json() : DEFAULT_CONFIG))
      .then((cfg) => setConfig({ ...DEFAULT_CONFIG, ...cfg }))
      .catch(() => setConfig(DEFAULT_CONFIG));
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem(AUTOSAVE_KEY);
    if (!saved) return;
    const restored = restoreSavedState(saved);
    if (!restored) return;
    setCurrentIndex(restored.currentIndex);
    setPerPuzzle(restored.perPuzzle);
  }, []);

  const { status, error, inputRequest, respondToInput, runCell, restart } = usePyodide(
    (config || DEFAULT_CONFIG).pyodideUrl
  );

  const updatePuzzleState = useCallback((id, updater) => {
    setPerPuzzle((prev) => ({ ...prev, [id]: updater(prev[id]) }));
  }, []);

  // Debounced autosave: a puzzle's source/outputs change often while typing
  // or streaming output, so only persist once things settle.
  useEffect(() => {
    clearTimeout(autosaveTimerRef.current);
    autosaveTimerRef.current = setTimeout(() => {
      localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ currentIndex, perPuzzle }));
    }, AUTOSAVE_DELAY_MS);
    return () => clearTimeout(autosaveTimerRef.current);
  }, [currentIndex, perPuzzle]);

  const puzzle = PUZZLES[currentIndex];
  const state = perPuzzle[puzzle.id];

  /** Run the current code puzzle's cell and stream its output into state. */
  const runPuzzle = useCallback(async () => {
    const id = puzzle.id;
    const source = sourcesRef.current.get(id) ?? perPuzzleRef.current[id]?.source ?? '';
    setBusyPuzzleId(id);
    updatePuzzleState(id, (s) => ({ ...s, outputs: [] }));
    const onStream = (name, text) => {
      updatePuzzleState(id, (s) => {
        const outputs = [...s.outputs];
        const last = outputs[outputs.length - 1];
        if (last && last.kind === 'stream' && last.name === name) {
          outputs[outputs.length - 1] = { ...last, text: last.text + text + '\n' };
        } else {
          outputs.push({ kind: 'stream', name, text: text + '\n' });
        }
        return { ...s, outputs };
      });
    };
    const { result, images, error: runError } = await runCell(id, source, onStream);
    updatePuzzleState(id, (s) => {
      const outputs = [...s.outputs];
      images.forEach((b64) => outputs.push({ kind: 'image', b64 }));
      if (result !== null) outputs.push({ kind: 'result', text: result });
      if (runError !== null) outputs.push({ kind: 'error', text: stripAnsi(runError) });
      return { ...s, outputs, hasRun: true };
    });
    setBusyPuzzleId(null);
  }, [puzzle.id, runCell, updatePuzzleState]);

  /** Compare the current code puzzle's captured stdout against its checker. */
  const checkCodePuzzle = useCallback(() => {
    const outputs = perPuzzleRef.current[puzzle.id]?.outputs ?? [];
    const outputText = outputs
      .filter((o) => o.kind === 'stream' && o.name === 'stdout')
      .map((o) => o.text)
      .join('');
    const { pass, message } = checkOutput(puzzle.checker, outputText);
    if (pass) updatePuzzleState(puzzle.id, (s) => ({ ...s, passed: true }));
    setDialog({ pass, message });
  }, [puzzle, updatePuzzleState]);

  /** Compare a gate puzzle's text-box answers against its checker. */
  const checkGatePuzzle = useCallback(() => {
    const values = perPuzzleRef.current[puzzle.id]?.gateValues ?? {};
    const pass = puzzle.checker.check(values);
    const message = pass ? puzzle.checker.successMessage : puzzle.checker.failureMessage;
    if (pass) updatePuzzleState(puzzle.id, (s) => ({ ...s, passed: true }));
    setDialog({ pass, message });
  }, [puzzle, updatePuzzleState]);

  const goNext = useCallback(() => {
    setCurrentIndex((i) => Math.min(i + 1, PUZZLES.length - 1));
  }, []);
  const goBack = useCallback(() => {
    setCurrentIndex((i) => Math.max(i - 1, 0));
  }, []);

  const closeDialog = useCallback(() => {
    const wasPass = dialog?.pass;
    setDialog(null);
    if (wasPass) goNext();
  }, [dialog, goNext]);

  const confirmResetProgress = useCallback(() => {
    setConfirmingReset(false);
    localStorage.removeItem(AUTOSAVE_KEY);
    sourcesRef.current = new Map();
    setPerPuzzle(buildInitialPuzzleState());
    setCurrentIndex(0);
    restart();
  }, [restart]);

  const cfg = config || DEFAULT_CONFIG;

  const canAdvance =
    puzzle.type === 'ending'
      ? false
      : puzzle.type === 'gate'
        ? Boolean(state.passed)
        : puzzle.checker
          ? Boolean(state.passed)
          : Boolean(state.hasRun);

  return (
    <div className="app">
      <Toolbar
        appTitle={cfg.appTitle}
        status={status}
        onRestart={restart}
        onResetProgress={() => setConfirmingReset(true)}
      />
      {status === 'error' && <p className="banner banner-error">Python failed to load: {error}</p>}
      {puzzle.type !== 'ending' && (
        <QuestProgress
          current={currentIndex + 1}
          total={TOTAL_STEPS}
          label={`Step ${currentIndex + 1} of ${TOTAL_STEPS}`}
        />
      )}
      <main className="notebook">
        {puzzle.type === 'code' && (
          <CodePuzzle
            puzzle={puzzle}
            source={state.source}
            onChange={(source) => {
              sourcesRef.current.set(puzzle.id, source);
              updatePuzzleState(puzzle.id, (s) => ({ ...s, source }));
            }}
            outputs={state.outputs}
            busy={busyPuzzleId === puzzle.id}
            kernelReady={status === 'ready'}
            hasRun={state.hasRun}
            inputRequest={inputRequest}
            onAnswerInput={respondToInput}
            onRun={runPuzzle}
            onCheck={checkCodePuzzle}
          />
        )}
        {puzzle.type === 'gate' && (
          <GatePuzzle
            puzzle={puzzle}
            values={state.gateValues}
            onChange={(fieldId, value) =>
              updatePuzzleState(puzzle.id, (s) => ({
                ...s,
                gateValues: { ...s.gateValues, [fieldId]: value },
              }))
            }
            onCheck={checkGatePuzzle}
          />
        )}
        {puzzle.type === 'ending' && <EndingScreen puzzle={puzzle} />}

        <div className="quest-nav">
          <button type="button" className="outline" disabled={currentIndex === 0} onClick={goBack}>
            Sail back
          </button>
          {puzzle.type !== 'ending' && (
            <button type="button" disabled={!canAdvance} onClick={goNext}>
              Onward!
            </button>
          )}
        </div>
      </main>
      {dialog && <ParchmentDialog pass={dialog.pass} message={dialog.message} onClose={closeDialog} />}
      {confirmingReset && (
        <ConfirmDialog
          message="Clear all your answers and start the quest over from Puzzle 1?"
          confirmLabel="Aye, start anew!"
          cancelLabel="Nay, keep sailing!"
          onConfirm={confirmResetProgress}
          onCancel={() => setConfirmingReset(false)}
        />
      )}
      <footer className="footer">
        <p>Runs entirely in your browser — nothing is uploaded to a server.</p>
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">
          <img
            className="licence-badge"
            src={`${import.meta.env.BASE_URL}CC_BY_NC_SA.png`}
            alt="Creative Commons Attribution-NonCommercial-ShareAlike 4.0 licence"
          />
        </a>
      </footer>
      <CMFloatAd />
    </div>
  );
}
