import React from 'react';

export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label displayed above the input */
  label?: string;
}

/**
 * TextField component wraps a native input and optionally renders a label.
 */
export const TextField: React.FC<TextFieldProps> = ({ label, className = '', ...rest }) => {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-[var(--color-on-primary)]">
          {label}
        </label>
      )}
      <input
        className={`px-3 py-2 border rounded bg-transparent text-[var(--color-on-primary)] border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] ${className}`}
        {...rest}
      />
    </div>
  );
};