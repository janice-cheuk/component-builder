import React from 'react';
import { Group as MantineGroup } from '@mantine/core';
import type { GroupProps as MantineGroupProps } from '@mantine/core';

export interface GroupProps extends MantineGroupProps {
  children: React.ReactNode;
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string | number;
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  style?: React.CSSProperties;
}

const GAP_VALUES = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
};

export const Group: React.FC<GroupProps> = ({
  children,
  gap = 'md',
  justify = 'flex-start',
  align = 'center',
  style,
  ...rest
}) => {
  const gapValue = typeof gap === 'string' && gap in GAP_VALUES
    ? GAP_VALUES[gap as keyof typeof GAP_VALUES]
    : gap;

  return (
    <MantineGroup
      gap={gapValue}
      justify={justify}
      align={align}
      style={style}
      {...rest}
    >
      {children}
    </MantineGroup>
  );
};
