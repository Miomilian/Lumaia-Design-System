import React from 'react';

export interface TabsProps {
  /** Array of tab labels */
  tabs: string[];
  /** Index of the selected tab */
  selected: number;
  /** Called when a tab is selected */
  onSelect: (index: number) => void;
}

/**
 * Tabs display horizontally arranged actions that switch between views.
 */
export const Tabs: React.FC<TabsProps> = ({ tabs, selected, onSelect }) => {
  return (
    <div className="flex border-b border-gray-200">
      {tabs.map((tab, i) => {
        const active = selected === i;
        return (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={`px-4 py-2 -mb-px border-b-2 focus:outline-none ${
              active
                ? 'border-[var(--color-primary)] text-[var(--color-primary)] font-medium'
                : 'border-transparent text-gray-600'
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
};