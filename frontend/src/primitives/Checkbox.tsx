import React from 'react';
import { useWidgetTheme } from '../theme/ThemeProvider';

export interface CheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  label?: string;
  onChange?: (checked: boolean) => void;
  style?: React.CSSProperties;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked = false,
  indeterminate = false,
  disabled = false,
  label,
  onChange,
  style,
}) => {
  const theme = useWidgetTheme();

  const isCheckedOrIndeterminate = checked || indeterminate;

  const getBoxStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      width: '18px',
      height: '18px',
      borderRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      transition: 'all 0.15s ease',
      cursor: disabled ? 'not-allowed' : 'pointer',
    };

    if (disabled) {
      return {
        ...baseStyles,
        backgroundColor: '#ebf0f5',
        border: isCheckedOrIndeterminate ? 'none' : '1px solid #dee5eb',
      };
    }

    if (isCheckedOrIndeterminate) {
      return {
        ...baseStyles,
        backgroundColor: theme.interactiveColor,
        border: 'none',
      };
    }

    return {
      ...baseStyles,
      backgroundColor: 'white',
      border: '1px solid #dee5eb',
    };
  };

  const handleClick = () => {
    if (!disabled) {
      onChange?.(!checked);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!disabled && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      onChange?.(!checked);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        ...style,
      }}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={disabled ? -1 : 0}
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      aria-disabled={disabled}
    >
      <div style={getBoxStyles()}>
        {checked && !indeterminate && (
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.6654 3.5L5.24935 9.91667L2.33268 7"
              stroke={disabled ? '#a1b0b7' : 'white'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {indeterminate && (
          <svg
            width="12"
            height="2"
            viewBox="0 0 12 2"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 1H11"
              stroke={disabled ? '#a1b0b7' : 'white'}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
      {label && (
        <span
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: '12px',
            fontWeight: 550,
            lineHeight: '1.55',
            color: disabled ? '#a1b0b7' : '#25252a',
            cursor: disabled ? 'not-allowed' : 'pointer',
            userSelect: 'none',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};
