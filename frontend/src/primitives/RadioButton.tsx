import React from 'react';
import { useWidgetTheme } from '../theme/ThemeProvider';

export interface RadioButtonProps {
  selected?: boolean;
  disabled?: boolean;
  label?: string;
  onChange?: (selected: boolean) => void;
  name?: string;
  value?: string;
  style?: React.CSSProperties;
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  selected = false,
  disabled = false,
  label,
  onChange,
  name,
  value,
  style,
}) => {
  const theme = useWidgetTheme();

  const getRadioStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      width: '18px',
      height: '18px',
      borderRadius: '9999px',
      flexShrink: 0,
      transition: 'all 0.15s ease',
      cursor: disabled ? 'not-allowed' : 'pointer',
      boxSizing: 'border-box',
    };

    if (disabled) {
      if (selected) {
        return {
          ...baseStyles,
          backgroundColor: '#a1b0b7',
          border: '5px solid #ebf0f5',
        };
      }
      return {
        ...baseStyles,
        backgroundColor: '#ebf0f5',
        border: '1px solid #dee5eb',
      };
    }

    if (selected) {
      return {
        ...baseStyles,
        backgroundColor: 'white',
        border: `5px solid ${theme.interactiveColor}`,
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
      onChange?.(!selected);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!disabled && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      onChange?.(!selected);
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
      role="radio"
      aria-checked={selected}
      aria-disabled={disabled}
    >
      <div style={getRadioStyles()}>
        <input
          type="radio"
          name={name}
          value={value}
          checked={selected}
          disabled={disabled}
          onChange={() => {}}
          style={{
            position: 'absolute',
            opacity: 0,
            width: 0,
            height: 0,
            margin: 0,
            padding: 0,
          }}
        />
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
