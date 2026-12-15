/**
 * checker.js
 * Compares a puzzle's captured stdout against its expected output.
 */

/** Strip ANSI colour escape codes (Python tracebacks are full of them). */
export function stripAnsi(text) {
  // eslint-disable-next-line no-control-regex
  return text.replace(/\x1b\[[0-9;]*m/g, '');
}

/** Trim trailing whitespace per line and leading/trailing blank lines, keeping internal blank lines intact. */
export function normalizeOutput(text) {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
    .trim();
}

/**
 * @param {import('../data/puzzles').Checker} checker
 * @param {string} outputText Captured stdout for the run being checked.
 * @returns {{ pass: boolean, message: string }}
 */
export function checkOutput(checker, outputText) {
  const actual = normalizeOutput(outputText);
  const expected = normalizeOutput(checker.expectedOutput);
  const pass = checker.match === 'contains' ? actual.includes(expected) : actual === expected;
  return { pass, message: pass ? checker.successMessage : checker.failureMessage };
}
