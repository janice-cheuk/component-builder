import React from 'react';
import { Button as MantineButton } from '@mantine/core';
import { useWidgetTheme } from '../theme/ThemeProvider';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'text';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: React.CSSProperties;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  fullWidth = false,
  style,
}) => {
  const theme = useWidgetTheme();

  const getVariantStyles = () => {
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
        };
      case 'text':
        return {
          backgroundColor: 'transparent',
          color: theme.interactiveColor,
          border: 'none',
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
        };
    }
  };

  const sizeMap = {
    sm: 'xs',
    md: 'sm',
    lg: 'md',
  } as const;

  return (
    <MantineButton
      onClick={onClick}
      disabled={disabled}
      fullWidth={fullWidth}
      size={sizeMap[size]}
      radius={theme.roundness.button}
      styles={{
        root: {
          ...getVariantStyles(),
          ...style,
        },
      }}
    >
      {children}
    </MantineButton>
  );
};
