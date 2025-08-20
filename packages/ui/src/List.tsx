import React from 'react';

/**
 * List renders a vertical list of items separated by dividers. Items are
 * passed as React nodes so they can be customised.
 */
export const List: React.FC<{ items: React.ReactNode[] }> = ({ items }) => {
  return (
    <ul className="divide-y divide-gray-200">
      {items.map((item, i) => (
        <li key={i} className="py-2">
          {item}
        </li>
      ))}
    </ul>
  );
};