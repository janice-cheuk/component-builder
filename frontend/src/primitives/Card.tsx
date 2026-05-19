import React from 'react';
import { Box } from '@mantine/core';
import { useWidgetTheme } from '../theme/ThemeProvider';

export interface CardProps {
  children: React.ReactNode;
  selectable?: boolean;
  selected?: boolean;
  onClick?: () => void;
  padding?: 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

const PADDING_VALUES = {
  sm: '12px',
  md: '16px',
  lg: '24px',
};

export const Card: React.FC<CardProps> = ({
  children,
  selectable = false,
  selected = false,
  onClick,
  padding = 'md',
  shadow,
  style,
}) => {
  const theme = useWidgetTheme();

  // Determine shadow based on theme if not explicitly provided
  const cardShadow = shadow
    ? shadow === 'none'
      ? 'none'
      : theme.themeStyle.cardShadow
    : theme.themeStyle.cardShadow;

  const baseStyles: React.CSSProperties = {
    padding: PADDING_VALUES[padding],
    borderRadius: `${theme.roundness.card}px`,
    backgroundColor: '#FFFFFF',
    boxShadow: cardShadow,
    border: '1px solid rgba(0, 0, 0, 0.08)',
    transition: 'all 0.2s ease',
    cursor: selectable ? 'pointer' : 'default',
    ...('backdropFilter' in theme.themeStyle ? { backdropFilter: theme.themeStyle.backdropFilter } : {}),
  };

  const hoverStyles: React.CSSProperties = selectable
    ? {
        borderColor: 'rgba(0, 0, 0, 0.12)',
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 16px rgba(0, 0, 0, 0.12)',
      }
    : {};

  const selectedStyles: React.CSSProperties = selected
    ? {
        border: `2px solid ${theme.interactiveColor}`,
        backgroundColor: theme.themeStyle.selectedBgTint
          ? `${theme.interactiveColor}08` // 5% opacity
          : '#FFFFFF',
      }
    : {};

  return (
    <Box
      component={selectable ? 'button' : 'div'}
      onClick={onClick}
      style={{
        ...baseStyles,
        ...selectedStyles,
        ...style,
        all: selectable ? 'unset' : undefined,
        ...baseStyles,
        ...selectedStyles,
        ...style,
      }}
      onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
        if (selectable && !selected) {
          Object.assign(e.currentTarget.style, hoverStyles);
        }
      }}
      onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
        if (selectable && !selected) {
          Object.assign(e.currentTarget.style, {
            borderColor: 'rgba(0, 0, 0, 0.08)',
            transform: 'translateY(0)',
            boxShadow: cardShadow,
          });
        }
      }}
    >
      {children}
    </Box>
  );
};
