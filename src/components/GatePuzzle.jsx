/**
 * GatePuzzle.jsx
 * A plain text-box puzzle with no Python involved - the final coordinate
 * and true-name steps that gate the end of the quest.
 */

import { useState } from 'react';

/**
 * @param {Object} props
 * @param {import('../data/puzzles').Puzzle} props.puzzle
 * @param {Object<string,string>} props.values
 * @param {(fieldId: string, value: string) => void} props.onChange
 * @param {() => void} props.onCheck
 */
export default function GatePuzzle({ puzzle, values, onChange, onCheck }) {
  const [touched, setTouched] = useState(false);

  const submit = () => {
    setTouched(true);
    onCheck();
  };

  const allFilled = puzzle.fields.every((f) => values[f.id]?.trim());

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

      <div className="gate-fields">
        {puzzle.fields.map((field) => (
          <div className="gate-field" key={field.id}>
            <label htmlFor={`gate-${puzzle.id}-${field.id}`}>{field.label}</label>
            <input
              id={`gate-${puzzle.id}-${field.id}`}
              type="text"
              value={values[field.id] ?? ''}
              onChange={(e) => onChange(field.id, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && allFilled) submit();
              }}
            />
          </div>
        ))}
      </div>

      <div className="puzzle-actions">
        <button type="button" disabled={!allFilled} onClick={submit}>
          Check me answer!
        </button>
      </div>
      {touched && !allFilled && <p className="gate-hint">Fill in every box first, matey.</p>}
    </article>
  );
}
