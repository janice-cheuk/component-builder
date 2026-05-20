import React, { useState } from 'react';
import { useWidgetTheme } from '../theme/ThemeProvider';

export interface InputProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  description?: string;
  subtext?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  size?: 'sm' | 'md';
  state?: 'base' | 'focused' | 'error' | 'disabled';
  multiline?: boolean;
  disabled?: boolean;
  error?: boolean;
  style?: React.CSSProperties;
}

export const Input: React.FC<InputProps> = ({
  value,
  onChange,
  placeholder,
  label,
  description,
  subtext,
  leftIcon,
  rightIcon,
  size = 'md',
  state,
  multiline = false,
  disabled = false,
  error = false,
  style,
}) => {
  const theme = useWidgetTheme();
  const [isFocused, setIsFocused] = useState(false);

  // Determine actual state
  const actualState = disabled
    ? 'disabled'
    : error
    ? 'error'
    : state || (isFocused ? 'focused' : 'base');

  const getBorderColor = () => {
    switch (actualState) {
      case 'focused':
        return theme.interactiveColor;
      case 'error':
        return '#ffc9c9';
      case 'disabled':
        return '#dee5eb';
      case 'base':
      default:
        return '#dee5eb';
    }
  };

  const getBackgroundColor = () => {
    return actualState === 'disabled' ? '#f8f9fa' : 'white';
  };

  const inputStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: multiline ? 'flex-start' : 'center',
    gap: leftIcon || rightIcon ? '8px' : '0px',
    height: multiline ? 'auto' : size === 'sm' ? '30px' : '36px',
    minHeight: multiline ? '107px' : undefined,
    paddingLeft: '12px',
    paddingRight: '12px',
    paddingTop: multiline ? '8px' : '0px',
    paddingBottom: multiline ? '8px' : '0px',
    backgroundColor: getBackgroundColor(),
    border: `1px solid ${getBorderColor()}`,
    borderRadius: `${theme.roundness.input}px`,
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: size === 'sm' ? '12px' : '14px',
    fontWeight: 425,
    lineHeight: '1.55',
    color: '#25252a',
    transition: 'border-color 0.2s ease',
    cursor: disabled ? 'not-allowed' : 'text',
  };

  const textInputStyles: React.CSSProperties = {
    flex: 1,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: size === 'sm' ? '12px' : '14px',
    fontWeight: 425,
    lineHeight: '1.55',
    color: disabled ? '#a1b0b7' : '#25252a',
    resize: multiline ? 'none' : undefined,
    minWidth: 0,
  };

  const placeholderColor = '#a1b0b7';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', ...style }}>
      {(label || description) && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
          }}
        >
          {label && (
            <label
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '12px',
                fontWeight: 650,
                lineHeight: '1.55',
                color: '#25252a',
              }}
            >
              {label}
            </label>
          )}
          {description && (
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '12px',
                fontWeight: 425,
                lineHeight: '1.55',
                color: '#5d666f',
                margin: 0,
              }}
            >
              {description}
            </p>
          )}
        </div>
      )}
      <div style={inputStyles}>
        {leftIcon && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '16px',
              height: '16px',
              flexShrink: 0,
            }}
          >
            {leftIcon}
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: '8px', minWidth: 0 }}>
          {multiline ? (
            <textarea
              value={value}
              onChange={(e) => onChange?.(e.target.value)}
              placeholder={placeholder}
              disabled={disabled}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              style={{
                ...textInputStyles,
                width: '100%',
                height: '100%',
              }}
            />
          ) : (
            <input
              type="text"
              value={value}
              onChange={(e) => onChange?.(e.target.value)}
              placeholder={placeholder}
              disabled={disabled}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              style={textInputStyles}
            />
          )}
        </div>
        {rightIcon && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '16px',
              height: '16px',
              flexShrink: 0,
            }}
          >
            {rightIcon}
          </div>
        )}
      </div>
      {subtext && (
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: '12px',
            fontWeight: 425,
            lineHeight: '1.55',
            color: error ? '#f03e3e' : '#5d666f',
            margin: 0,
          }}
        >
          {subtext}
        </p>
      )}
      <style>
        {`
          input::placeholder,
          textarea::placeholder {
            color: ${placeholderColor};
            opacity: 1;
          }
        `}
      </style>
    </div>
  );
};
