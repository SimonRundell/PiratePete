/**
 * CodePuzzle.jsx
 * One code-based puzzle screen: story/objective, a Monaco Python editor,
 * Run / Check Answer buttons, the captured output, and an inline answer
 * box when the running cell calls input() (puzzle 13's cave walk).
 */

import { useState } from 'react';
import Editor from '@monaco-editor/react';
import OutputArea from './OutputArea';
import InputPrompt from './InputPrompt';
import { preferredMonacoTheme } from '../monacoSetup';

/**
 * @param {Object} props
 * @param {import('../data/puzzles').Puzzle} props.puzzle
 * @param {string} props.source
 * @param {(source: string) => void} props.onChange
 * @param {Array<Object>} props.outputs
 * @param {boolean} props.busy
 * @param {boolean} props.kernelReady
 * @param {boolean} props.hasRun
 * @param {{cellId: string, prompt: string}|null} props.inputRequest
 * @param {(value: string) => void} props.onAnswerInput
 * @param {() => void} props.onRun
 * @param {() => void} props.onCheck
 */
export default function CodePuzzle({
  puzzle,
  source,
  onChange,
  outputs,
  busy,
  kernelReady,
  hasRun,
  inputRequest,
  onAnswerInput,
  onRun,
  onCheck,
}) {
  const [theme, setTheme] = useState(preferredMonacoTheme());

  const waitingForInput = busy && inputRequest?.cellId === puzzle.id;

  return (
    <article className="puzzle-card parchment-edge">
      <h2 className="puzzle-title">
        {puzzle.number != null && <span className="puzzle-number">Puzzle {puzzle.number}</span>}
        {puzzle.title}
      </h2>
      <p className="puzzle-story">
        <strong>Story:</strong> {puzzle.story}
      </p>
      <p className="puzzle-objective">
        <strong>Objective:</strong> {puzzle.objective}
      </p>
      {puzzle.bullets && (
        <ul className="puzzle-bullets">
          {puzzle.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}

      <div className="puzzle-editor">
        <Editor
          height="260px"
          language="python"
          theme={theme}
          value={source}
          onChange={(value) => onChange(value ?? '')}
          onMount={() => {
            const mq = window.matchMedia('(prefers-color-scheme: dark)');
            const update = () => setTheme(preferredMonacoTheme());
            mq.addEventListener('change', update);
          }}
          options={{
            fontFamily: "'Courier New', monospace",
            fontSize: 14,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
          }}
        />
      </div>

      <div className="puzzle-actions">
        <button type="button" disabled={!kernelReady || busy} onClick={onRun}>
          {busy ? 'Sailing…' : 'Hoist sail!'}
        </button>
        {puzzle.checker && (
          <button type="button" className="outline" disabled={!hasRun || busy} onClick={onCheck}>
            Check me answer!
          </button>
        )}
      </div>

      <OutputArea outputs={outputs} />
      {waitingForInput && <InputPrompt prompt={inputRequest.prompt} onSubmit={onAnswerInput} />}
    </article>
  );
}
