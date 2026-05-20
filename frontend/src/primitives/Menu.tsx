import React, { useState } from 'react';

export interface MenuItem {
  label: string;
  value: string;
  selected?: boolean;
}

export interface MenuProps {
  items: MenuItem[];
  onSelectItem?: (item: MenuItem) => void;
  style?: React.CSSProperties;
}

export const Menu: React.FC<MenuProps> = ({ items, onSelectItem, style }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'white',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0px 10px 10px -5px rgba(0, 0, 0, 0.04), 0px 20px 25px -5px rgba(0, 0, 0, 0.05), 0px 1px 3px 0px rgba(0, 0, 0, 0.05)',
        ...style,
      }}
    >
      {items.map((item, index) => (
        <div
          key={index}
          onClick={() => onSelectItem?.(item)}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 12px',
            backgroundColor: item.selected
              ? '#f1f5ff'
              : hoveredIndex === index
              ? '#f8f9fa'
              : 'transparent',
            cursor: 'pointer',
            transition: 'background-color 0.15s ease',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: '8px' }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '14px',
                fontWeight: 425,
                lineHeight: '1.55',
                color: '#25252a',
              }}
            >
              {item.label}
            </span>
          </div>
          {item.selected && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '16px',
                height: '16px',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.3327 4L5.99935 11.3333L2.66602 8"
                  stroke="#25252a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
