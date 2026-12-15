/**
 * Toolbar.jsx
 * Top bar: app title, kernel status, restart / reset-progress.
 */

/** Human-readable labels for kernel states. */
const STATUS_LABELS = {
  loading: 'Loading the ship (Python is starting)…',
  ready: 'Ready to sail',
  running: 'Under way…',
  error: "The engine's broke, Cap'n!",
};

/**
 * @param {Object} props
 * @param {string} props.appTitle
 * @param {'loading'|'ready'|'running'|'error'} props.status
 * @param {() => void} props.onRestart
 * @param {() => void} props.onResetProgress
 */
export default function Toolbar({ appTitle, status, onRestart, onResetProgress }) {
  return (
    <header className="toolbar">
      <div className="toolbar-brand">
        <img className="app-logo" src={`${import.meta.env.BASE_URL}favicon.png`} alt="" />
        <span className="app-title">{appTitle}</span>
      </div>
      <div className="toolbar-actions">
        <button type="button" className="secondary" onClick={onRestart}>
          Restart the engine
        </button>
        <button type="button" className="secondary" onClick={onResetProgress}>
          Scuttle me progress
        </button>
      </div>
      <span className={`kernel-status status-${status}`}>{STATUS_LABELS[status]}</span>
    </header>
  );
}
