import React from 'react';
import { Stack as MantineStack } from '@mantine/core';
import type { StackProps as MantineStackProps } from '@mantine/core';

export interface StackProps extends MantineStackProps {
  children: React.ReactNode;
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string | number;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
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
  justify,
  style,
  ...rest
}) => {
  const gapValue = typeof gap === 'string' && gap in GAP_VALUES
    ? GAP_VALUES[gap as keyof typeof GAP_VALUES]
    : gap;

  return (
    <MantineStack
      gap={gapValue}
      align={align}
      justify={justify}
      style={style}
      {...rest}
    >
      {children}
    </MantineStack>
  );
};
