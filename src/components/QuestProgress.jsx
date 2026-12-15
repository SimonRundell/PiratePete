/**
 * QuestProgress.jsx
 * A slim progress bar showing how far through the quest the student is.
 */

/**
 * @param {Object} props
 * @param {number} props.current 1-based index of the current puzzle.
 * @param {number} props.total   Total number of puzzles (excluding the ending screen).
 * @param {string} props.label   e.g. "Puzzle 6 of 15".
 */
export default function QuestProgress({ current, total, label }) {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="quest-progress" role="group" aria-label="Quest progress">
      <div
        className="quest-progress-track"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuetext={label}
      >
        <div className="quest-progress-fill" style={{ width: `${percent}%` }} />
      </div>
      <span className="quest-progress-label">{label}</span>
    </div>
  );
}
