import React from 'react';
import { Box } from '@mantine/core';
import { useWidgetTheme } from '../theme/ThemeProvider';
import { Group } from './Group';

export interface SelectableListItemProps {
  children: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  leadingContent?: React.ReactNode; // Icon, image, or avatar
  trailingContent?: React.ReactNode; // Badge, price, or icon
  style?: React.CSSProperties;
}

export const SelectableListItem: React.FC<SelectableListItemProps> = ({
  children,
  selected = false,
  onClick,
  leadingContent,
  trailingContent,
  style,
}) => {
  const theme = useWidgetTheme();

  const baseStyles: React.CSSProperties = {
    padding: '12px 16px',
    borderRadius: `${theme.roundness.container}px`,
    border: '1px solid transparent',
    backgroundColor: '#FFFFFF',
    cursor: onClick ? 'pointer' : 'default',
    transition: 'all 0.15s ease',
  };

  const hoverStyles: React.CSSProperties = onClick
    ? {
        backgroundColor: 'rgba(0, 0, 0, 0.02)',
        borderColor: 'rgba(0, 0, 0, 0.08)',
      }
    : {};

  const selectedStyles: React.CSSProperties = selected
    ? {
        backgroundColor: `${theme.interactiveColor}08`, // 5% opacity
        borderColor: theme.interactiveColor,
      }
    : {};

  return (
    <Box
      component={onClick ? 'button' : 'div'}
      onClick={onClick}
      style={{
        ...baseStyles,
        ...selectedStyles,
        ...style,
        all: onClick ? 'unset' : undefined,
        ...baseStyles,
        ...selectedStyles,
        ...style,
      }}
      onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
        if (onClick && !selected) {
          Object.assign(e.currentTarget.style, hoverStyles);
        }
      }}
      onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
        if (onClick && !selected) {
          Object.assign(e.currentTarget.style, {
            backgroundColor: '#FFFFFF',
            borderColor: 'transparent',
          });
        }
      }}
    >
      <Group gap="md" justify="space-between" align="center">
        {leadingContent && (
          <Box style={{ flexShrink: 0 }}>
            {leadingContent}
          </Box>
        )}

        <Box style={{ flex: 1, minWidth: 0 }}>
          {typeof children === 'string' ? (
            <div style={{ color: '#25252A' }}>{children}</div>
          ) : (
            children
          )}
        </Box>

        {trailingContent && (
          <Box style={{ flexShrink: 0 }}>
            {trailingContent}
          </Box>
        )}
      </Group>
    </Box>
  );
};
