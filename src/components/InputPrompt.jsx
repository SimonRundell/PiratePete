/**
 * InputPrompt.jsx
 * Inline answer box shown while a running cell is waiting on input().
 * Submitting resolves the Python-side await and lets the cell continue.
 * Licensed under CC BY-NC-SA 4.0.
 */

import { useState } from 'react';

/**
 * @param {Object} props
 * @param {string} props.prompt   Text passed to Python's input(prompt).
 * @param {(value: string) => void} props.onSubmit
 */
export default function InputPrompt({ prompt, onSubmit }) {
  const [value, setValue] = useState('');

  const submit = () => {
    onSubmit(value);
    setValue('');
  };

  return (
    <div className="input-prompt" role="group" aria-label="Answer needed">
      <label className="input-prompt-label" htmlFor="input-prompt-field">
        {prompt || 'The code needs an answer:'}
      </label>
      <div className="input-prompt-row">
        <input
          id="input-prompt-field"
          type="text"
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit();
          }}
        />
        <button type="button" onClick={submit}>
          Answer
        </button>
      </div>
    </div>
  );
}
