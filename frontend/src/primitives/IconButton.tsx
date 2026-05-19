import React from 'react';
import { ActionIcon } from '@mantine/core';
import { useWidgetTheme } from '../theme/ThemeProvider';

export interface IconButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'plain' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  compact?: boolean;
  'aria-label'?: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  compact = false,
  'aria-label': ariaLabel,
}) => {
  const theme = useWidgetTheme();

  const getVariantStyles = () => {
    if (disabled) {
      return {
        backgroundColor: '#EBF0F5',
        color: '#A1B0B7',
        border: 'none',
        cursor: 'not-allowed',
        '&:hover': {
          backgroundColor: '#EBF0F5',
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
          backgroundColor: 'transparent',
          color: '#25252A',
          border: '1px solid #DEE5EB',
          '&:hover': {
            backgroundColor: '#F8F9FA',
          },
          '&:active': {
            backgroundColor: '#EBF0F5',
          },
        };
      case 'plain':
        return {
          backgroundColor: 'transparent',
          color: '#25252A',
          border: 'none',
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
          '&:active': {
            backgroundColor: 'rgba(0, 0, 0, 0.08)',
          },
        };
      case 'subtle':
        return {
          backgroundColor: 'transparent',
          color: theme.interactiveColor,
          border: 'none',
          '&:hover': {
            backgroundColor: `${theme.interactiveColor}08`,
          },
          '&:active': {
            backgroundColor: `${theme.interactiveColor}15`,
          },
        };
    }
  };

  // Size mapping: sm = 30px, md = 36px, lg = 42px
  // Icon sizes: sm = 14px, md = 16px, lg = 18px
  // Padding: sm = 4px, md = 6px, lg = 8px
  const getSizeStyles = () => {
    if (compact) {
      switch (size) {
        case 'sm':
          return { width: 22, height: 22, padding: 4 };
        case 'md':
          return { width: 26, height: 26, padding: 5 };
        case 'lg':
          return { width: 30, height: 30, padding: 6 };
      }
    } else {
      switch (size) {
        case 'sm':
          return { width: 30, height: 30, padding: 8 };
        case 'md':
          return { width: 36, height: 36, padding: 10 };
        case 'lg':
          return { width: 42, height: 42, padding: 12 };
      }
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  return (
    <ActionIcon
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      radius={theme.roundness.button}
      styles={{
        root: {
          ...variantStyles,
          ...sizeStyles,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.2s ease',
          '&:not([data-disabled])': {
            backgroundColor: variantStyles.backgroundColor,
            color: variantStyles.color,
            border: variantStyles.border,
          },
          '&:not([data-disabled]):hover': variantStyles['&:hover'],
          '&:not([data-disabled]):active': variantStyles['&:active'],
        },
      }}
    >
      {children}
    </ActionIcon>
  );
};
