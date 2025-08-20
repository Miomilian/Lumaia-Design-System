import React from 'react';

/**
 * AppBar provides a horizontal bar across the top of the page for branding,
 * titles and actions. It uses the primary colour by default.
 */
export const AppBar: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`w-full px-4 py-2 bg-[var(--color-primary)] text-[var(--color-on-primary)] flex items-center ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};