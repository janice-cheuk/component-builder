import React from 'react';
import { Group as MantineGroup } from '@mantine/core';

export interface GroupProps {
  children: React.ReactNode;
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between';
  align?: 'flex-start' | 'center' | 'flex-end';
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
}) => {
  return (
    <MantineGroup
      gap={GAP_VALUES[gap]}
      justify={justify}
      align={align}
      style={style}
    >
      {children}
    </MantineGroup>
  );
};
