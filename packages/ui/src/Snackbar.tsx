import React, { useEffect } from 'react';

export interface SnackbarProps {
  /** Whether the snackbar is visible */
  open: boolean;
  /** Message to display */
  message: string;
  /** Duration in milliseconds before auto‑hide */
  duration?: number;
  /** Called when the snackbar hides */
  onClose?: () => void;
}

/**
 * Snackbar displays a brief message near the bottom of the screen. It hides
 * automatically after `duration` milliseconds.
 */
export const Snackbar: React.FC<SnackbarProps> = ({ open, message, duration = 3000, onClose }) => {
  useEffect(() => {
    if (open && onClose) {
      const timer = setTimeout(() => onClose(), duration);
      return () => clearTimeout(timer);
    }
  }, [open, duration, onClose]);
  if (!open) return null;
  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-[var(--color-primary)] text-[var(--color-on-primary)] px-4 py-2 rounded shadow">
      {message}
    </div>
  );
};