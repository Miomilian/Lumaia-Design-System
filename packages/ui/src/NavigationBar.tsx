import React from 'react';

export interface NavigationItem {
  label: string;
  onClick: () => void;
  selected?: boolean;
}

/**
 * NavigationBar displays a row of navigation items. Each item can be
 * highlighted when selected.
 */
export const NavigationBar: React.FC<{ items: NavigationItem[] }> = ({ items }) => {
  return (
    <nav className="flex justify-around bg-[var(--color-surface)] border-t border-gray-200">
      {items.map((item, i) => (
        <button
          key={i}
          onClick={item.onClick}
          className={`flex-1 py-2 ${item.selected ? 'text-[var(--color-primary)] font-medium' : 'text-gray-600'}`}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
};