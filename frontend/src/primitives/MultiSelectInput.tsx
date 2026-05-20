import React, { useState } from 'react';
import { useWidgetTheme } from '../theme/ThemeProvider';
import { Badge } from './Badge';
import { Menu } from './Menu';
import type { MenuItem } from './Menu';

export interface MultiSelectInputProps {
  selectedItems?: string[];
  onRemoveItem?: (item: string) => void;
  placeholder?: string;
  label?: string;
  description?: string;
  subtext?: string;
  rightIcon?: React.ReactNode;
  size?: 'sm' | 'md';
  state?: 'base' | 'focused' | 'error' | 'disabled';
  disabled?: boolean;
  error?: boolean;
  showCount?: boolean;
  maxVisibleItems?: number;
  showMenu?: boolean;
  menuItems?: MenuItem[];
  onToggleMenu?: () => void;
  onSelectMenuItem?: (item: MenuItem) => void;
  style?: React.CSSProperties;
}

export const MultiSelectInput: React.FC<MultiSelectInputProps> = ({
  selectedItems = [],
  onRemoveItem,
  placeholder,
  label,
  description,
  subtext,
  rightIcon,
  size = 'md',
  state,
  disabled = false,
  error = false,
  showCount = false,
  maxVisibleItems,
  showMenu = false,
  menuItems = [],
  onToggleMenu,
  onSelectMenuItem,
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

  // Determine which items to show
  let visibleItems = selectedItems;
  let hiddenCount = 0;

  if (maxVisibleItems && selectedItems.length > maxVisibleItems) {
    visibleItems = selectedItems.slice(0, maxVisibleItems);
    hiddenCount = selectedItems.length - maxVisibleItems;
  }

  const hasTags = selectedItems.length > 0 && !placeholder;
  const paddingY = size === 'sm' ? (hasTags ? '4px' : '0px') : hasTags ? '7px' : '0px';

  const inputStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '0px',
    minHeight: size === 'sm' ? '30px' : '36px',
    paddingLeft: '12px',
    paddingRight: '12px',
    paddingTop: paddingY,
    paddingBottom: paddingY,
    backgroundColor: getBackgroundColor(),
    border: `1px solid ${getBorderColor()}`,
    borderRadius: `${theme.roundness.input}px`,
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: size === 'sm' ? '12px' : '14px',
    fontWeight: 425,
    lineHeight: '1.55',
    color: '#25252a',
    transition: 'border-color 0.2s ease',
    cursor: disabled ? 'not-allowed' : 'pointer',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', position: 'relative', ...style }}>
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
      <div
        style={inputStyles}
        onClick={() => !disabled && onToggleMenu?.()}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        tabIndex={disabled ? -1 : 0}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4px',
            flex: 1,
            alignItems: 'center',
            minWidth: 0,
          }}
        >
          {selectedItems.length === 0 && placeholder ? (
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: size === 'sm' ? '12px' : '14px',
                fontWeight: 425,
                lineHeight: '1.55',
                color: '#a1b0b7',
              }}
            >
              {placeholder}
            </span>
          ) : (
            <>
              {visibleItems.map((item, index) => (
                <Badge
                  key={index}
                  variant="section"
                  onClick={
                    disabled || !onRemoveItem
                      ? undefined
                      : (e) => {
                          e.stopPropagation();
                          onRemoveItem(item);
                        }
                  }
                  style={{ cursor: disabled || !onRemoveItem ? 'default' : 'pointer' }}
                >
                  {item}
                </Badge>
              ))}
              {(showCount && hiddenCount > 0) && (
                <Badge variant="section">+{hiddenCount} more</Badge>
              )}
            </>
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
      {showMenu && menuItems.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            right: 0,
            zIndex: 1000,
          }}
        >
          <Menu items={menuItems} onSelectItem={onSelectMenuItem} />
        </div>
      )}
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
    </div>
  );
};
