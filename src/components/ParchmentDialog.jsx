/**
 * ParchmentDialog.jsx
 * Modal popup styled as a torn scrap of parchment, used to announce a
 * puzzle checker's result.
 */

import { useEffect, useRef } from 'react';

/**
 * @param {Object} props
 * @param {boolean} props.pass
 * @param {string} props.message
 * @param {() => void} props.onClose
 */
export default function ParchmentDialog({ pass, message, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="dialog-overlay" role="presentation" onClick={onClose}>
      <div
        className={`parchment-dialog parchment-edge ${pass ? 'parchment-dialog--pass' : 'parchment-dialog--fail'}`}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="parchment-dialog-message"
        onClick={(e) => e.stopPropagation()}
      >
        <p id="parchment-dialog-message" className="parchment-dialog-message">
          {message}
        </p>
        <button type="button" ref={closeButtonRef} onClick={onClose}>
          {pass ? 'Onward!' : 'Arr, try again!'}
        </button>
      </div>
    </div>
  );
}
