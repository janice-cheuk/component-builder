import React from 'react';
import { Badge as MantineBadge } from '@mantine/core';
import { useWidgetTheme } from '../theme/ThemeProvider';

export interface BadgeProps {
  children: React.ReactNode;
  color?: 'brand' | 'neutral' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

const COLOR_MAP = {
  brand: 'brand',
  neutral: 'gray',
  success: 'green',
  warning: 'yellow',
  error: 'red',
} as const;

export const Badge: React.FC<BadgeProps> = ({
  children,
  color = 'neutral',
  size = 'md',
  style,
}) => {
  const theme = useWidgetTheme();

  const sizeMap = {
    sm: 'xs',
    md: 'sm',
    lg: 'md',
  } as const;

  return (
    <MantineBadge
      color={COLOR_MAP[color]}
      size={sizeMap[size]}
      radius={theme.roundness.button / 2} // Badges are smaller, use half roundness
      style={style}
    >
      {children}
    </MantineBadge>
  );
};
