import React from 'react';
import { Button as MantineButton } from '@mantine/core';
import { useWidgetTheme } from '../theme/ThemeProvider';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'text' | 'ai';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
  compact?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  showFocusRing?: boolean;
  style?: React.CSSProperties;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  fullWidth = false,
  compact = false,
  leftIcon,
  rightIcon,
  showFocusRing = false,
  style,
}) => {
  const theme = useWidgetTheme();

  const getVariantStyles = () => {
    if (disabled) {
      return {
        backgroundColor: '#E8EAED',
        color: '#9CA3AF',
        border: '1px solid rgba(0, 0, 0, 0.08)',
        cursor: 'not-allowed',
        opacity: 0.6,
        '&:hover': {
          backgroundColor: '#E8EAED',
        },
      };
    }

    switch (variant) {
      case 'primary':
        return {
          backgroundColor: theme.interactiveColor,
          color: theme.textOnInteractive,
          border: 'none',
          '&:hover': {
            backgroundColor: theme.interactiveHover,
          },
          '&:active': {
            backgroundColor: theme.interactiveActive,
          },
        };
      case 'secondary':
        return {
          backgroundColor: '#F4F6F8',
          color: '#25252A',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          '&:hover': {
            backgroundColor: '#E8EAED',
          },
          '&:active': {
            backgroundColor: '#DEE2E6',
          },
        };
      case 'text':
        return {
          backgroundColor: 'transparent',
          color: theme.interactiveColor,
          border: 'none',
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
          '&:active': {
            backgroundColor: 'rgba(0, 0, 0, 0.08)',
          },
        };
      case 'ai':
        return {
          backgroundColor: '#FFFFFF',
          color: theme.interactiveColor,
          border: `1px solid ${theme.interactiveColor}`,
          '&:hover': {
            backgroundColor: `${theme.interactiveColor}08`,
            borderColor: theme.interactiveHover,
          },
          '&:active': {
            backgroundColor: `${theme.interactiveColor}15`,
            borderColor: theme.interactiveActive,
          },
        };
    }
  };

  const sizeMap = {
    sm: 'xs',
    md: 'sm',
    lg: 'md',
  } as const;

  const focusRingStyles = showFocusRing
    ? {
        boxShadow: `0 0 0 4px ${theme.interactiveColor}40`,
        outline: `2px solid ${theme.interactiveColor}`,
        outlineOffset: '2px',
      }
    : {};

  const variantStyles = getVariantStyles();

  return (
    <MantineButton
      onClick={onClick}
      disabled={disabled}
      fullWidth={fullWidth}
      size={sizeMap[size]}
      radius={theme.roundness.button}
      leftSection={leftIcon}
      rightSection={rightIcon}
      variant="default"
      styles={{
        root: {
          ...variantStyles,
          ...(compact ? { paddingLeft: '12px', paddingRight: '12px', height: 'auto' } : {}),
          ...focusRingStyles,
          ...style,
          // Force override Mantine's default colors
          '&:not([data-disabled])': {
            backgroundColor: variantStyles.backgroundColor,
            color: variantStyles.color,
            border: variantStyles.border,
            background: variantStyles.background || variantStyles.backgroundColor,
          },
          '&:not([data-disabled]):hover': variantStyles['&:hover'],
          '&:not([data-disabled]):active': variantStyles['&:active'],
        },
        section: {
          marginRight: leftIcon ? 8 : 0,
          marginLeft: rightIcon ? 8 : 0,
        },
        label: {
          color: 'inherit', // Ensure label inherits text color
        },
      }}
    >
      {children}
    </MantineButton>
  );
};
