import React from 'react';

/**
 * Card component: a container with padding, border and subtle shadow.
 */
export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className = '', children, ...props }) => {
  return (
    <div
      className={`rounded border border-gray-200 shadow-sm bg-[var(--color-surface)] p-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};