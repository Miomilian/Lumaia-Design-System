import React from 'react';

/**
 * ProgressBar shows the completion of a task as a horizontal bar. The value
 * should be between 0 and 100.
 */
export const ProgressBar: React.FC<{ value: number }> = ({ value }) => {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full h-2 bg-gray-200 rounded">
      <div
        className="h-full bg-[var(--color-primary)] rounded"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
};