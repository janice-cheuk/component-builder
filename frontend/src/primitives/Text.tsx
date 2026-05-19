import React from 'react';
import { Text as MantineText } from '@mantine/core';

export interface TextProps {
  children: React.ReactNode;
  variant?: 'heading' | 'body' | 'caption' | 'label';
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  weight?: 'normal' | 'medium' | 'bold';
  style?: React.CSSProperties;
}

export const Text: React.FC<TextProps> = ({
  children,
  variant = 'body',
  size,
  color,
  weight,
  style,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'heading':
        return {
          fontSize: size === 'lg' ? '1.5rem' : size === 'sm' ? '1.125rem' : '1.25rem',
          fontWeight: weight || 600,
          lineHeight: 1.3,
        };
      case 'body':
        return {
          fontSize: size === 'lg' ? '1.125rem' : size === 'sm' ? '0.875rem' : '1rem',
          fontWeight: weight || 400,
          lineHeight: 1.5,
        };
      case 'caption':
        return {
          fontSize: size === 'lg' ? '0.875rem' : size === 'sm' ? '0.75rem' : '0.8125rem',
          fontWeight: weight || 400,
          lineHeight: 1.4,
          color: color || 'rgba(0, 0, 0, 0.6)',
        };
      case 'label':
        return {
          fontSize: size === 'lg' ? '0.875rem' : size === 'sm' ? '0.75rem' : '0.8125rem',
          fontWeight: weight || 500,
          lineHeight: 1.4,
          textTransform: 'uppercase' as const,
          letterSpacing: '0.5px',
        };
    }
  };

  return (
    <MantineText
      style={{
        ...getVariantStyles(),
        color,
        ...style,
      }}
    >
      {children}
    </MantineText>
  );
};
