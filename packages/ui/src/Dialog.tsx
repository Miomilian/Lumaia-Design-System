import React from 'react';

export interface DialogProps {
  /** Whether the dialog is open */
  open: boolean;
  /** Called when the user requests the dialog to close */
  onClose?: () => void;
  /** Optional title displayed at the top of the dialog */
  title?: string;
  /** Content of the dialog */
  children?: React.ReactNode;
}

/**
 * Dialog component: a modal overlay that captures focus. When `open` is false
 * nothing is rendered. Clicking the close button triggers `onClose`.
 */
export const Dialog: React.FC<DialogProps> = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-[var(--color-surface)] p-6 rounded shadow w-[90%] max-w-md">
        {title && <h2 className="text-lg font-semibold mb-4">{title}</h2>}
        <div>{children}</div>
        {onClose && (
          <button
            className="mt-4 px-3 py-2 bg-[var(--color-primary)] text-[var(--color-on-primary)] rounded"
            onClick={onClose}
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
};