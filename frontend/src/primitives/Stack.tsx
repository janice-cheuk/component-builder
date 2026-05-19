import React from 'react';
import { Stack as MantineStack } from '@mantine/core';

export interface StackProps {
  children: React.ReactNode;
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  style?: React.CSSProperties;
}

const GAP_VALUES = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
};

export const Stack: React.FC<StackProps> = ({
  children,
  gap = 'md',
  align = 'stretch',
  style,
}) => {
  return (
    <MantineStack
      gap={GAP_VALUES[gap]}
      align={align}
      style={style}
    >
      {children}
    </MantineStack>
  );
};
