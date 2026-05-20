import React, { useState } from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'positive' | 'light' | 'warning' | 'negative' | 'disabled' | 'section' | 'surface';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  count?: number | string;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'light',
  leftIcon,
  rightIcon,
  count,
  onClick,
  style,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const isClickable = !!onClick;

  const getVariantStyles = () => {
    switch (variant) {
      case 'positive':
        return {
          backgroundColor: isHovered ? '#c3fae8' : '#e6fcf5',
          color: '#099268',
        };
      case 'light':
        return {
          backgroundColor: '#f1f5ff',
          color: '#25252a',
        };
      case 'warning':
        return {
          backgroundColor: '#fff9db',
          color: '#f08c00',
        };
      case 'negative':
        return {
          backgroundColor: '#fff5f5',
          color: '#f03e3e',
        };
      case 'disabled':
        return {
          backgroundColor: '#ebf0f5',
          color: '#a1b0b7',
        };
      case 'section':
        return {
          backgroundColor: '#ebf0f5',
          color: '#25252a',
        };
      case 'surface':
        return {
          backgroundColor: 'white',
          color: '#25252a',
        };
    }
  };

  const variantStyles = getVariantStyles();
  const hasCount = count !== undefined;
  const paddingRight = hasCount ? '3px' : '8px';

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        height: '22px',
        paddingLeft: '8px',
        paddingRight,
        paddingTop: '0px',
        paddingBottom: '0px',
        borderRadius: '9999px',
        backgroundColor: variantStyles.backgroundColor,
        color: variantStyles.color,
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: '12px',
        fontWeight: 550,
        lineHeight: '1.55',
        cursor: isClickable ? 'pointer' : 'default',
        transition: 'background-color 0.2s ease',
        ...style,
      }}
    >
      {leftIcon && (
        <div style={{ display: 'flex', alignItems: 'center', width: '14px', height: '14px' }}>
          {leftIcon}
        </div>
      )}
      <span style={{ whiteSpace: 'nowrap' }}>{children}</span>
      {rightIcon && (
        <div style={{ display: 'flex', alignItems: 'center', width: '14px', height: '14px' }}>
          {rightIcon}
        </div>
      )}
      {hasCount && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '16px',
            minWidth: '16px',
            paddingLeft: '4px',
            paddingRight: '4px',
            borderRadius: '9px',
            backgroundColor: variant === 'section' ? '#ebf0f5' : 'white',
            color: variantStyles.color,
            fontSize: '11px',
            fontWeight: 550,
            lineHeight: '1.55',
          }}
        >
          {count}
        </div>
      )}
    </div>
  );
};
