import React from 'react';

/**
 * Props for the Button component.
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual variant of the button. Additional variants can be introduced in
   * future releases.
   */
  variant?: 'primary' | 'secondary';
}

/**
 * A simple button component that demonstrates how to consume design tokens.
 * The colours reference CSS custom properties generated from the token file.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  className = '',
  children,
  ...rest
}) => {
  const base =
    'inline-flex items-center justify-center px-4 py-2 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';
  const variants: Record<string, string> = {
    primary: 'bg-[var(--color-primary-light)] text-[var(--color-on-primary-light)] hover:bg-[var(--color-primary-dark)]',
    secondary:
      'bg-transparent text-[var(--color-primary-light)] border border-[var(--color-primary-light)] hover:bg-[var(--color-primary-light)/0.1]'
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
};