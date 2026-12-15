/**
 * EndingScreen.jsx
 * The closing screen shown once the treasure chest has been opened.
 */

/**
 * @param {{ puzzle: import('../data/puzzles').Puzzle }} props
 */
export default function EndingScreen({ puzzle }) {
  return (
    <article className="puzzle-card parchment-edge ending-card">
      <h2 className="puzzle-title">{puzzle.title}</h2>
      <p className="puzzle-story">{puzzle.story}</p>
      <p className="ending-flourish">The End</p>
    </article>
  );
}
