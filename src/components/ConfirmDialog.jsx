/**
 * ConfirmDialog.jsx
 * A parchment-styled yes/cancel confirmation, used in place of the
 * browser's native confirm() so destructive actions (like resetting
 * progress) stay in theme.
 */

import { useEffect, useRef } from 'react';

/**
 * @param {Object} props
 * @param {string} props.message
 * @param {string} [props.confirmLabel]
 * @param {string} [props.cancelLabel]
 * @param {() => void} props.onConfirm
 * @param {() => void} props.onCancel
 */
export default function ConfirmDialog({
  message,
  confirmLabel = 'Aye, do it',
  cancelLabel = 'Nay, leave it be',
  onConfirm,
  onCancel,
}) {
  const cancelButtonRef = useRef(null);

  useEffect(() => {
    cancelButtonRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onCancel]);

  return (
    <div className="dialog-overlay" role="presentation" onClick={onCancel}>
      <div
        className="parchment-dialog parchment-edge"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-message"
        onClick={(e) => e.stopPropagation()}
      >
        <p id="confirm-dialog-message" className="parchment-dialog-message">
          {message}
        </p>
        <div className="parchment-dialog-actions">
          <button type="button" className="outline" ref={cancelButtonRef} onClick={onCancel}>
            {cancelLabel}
          </button>
          <button type="button" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
