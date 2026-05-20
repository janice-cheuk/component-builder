import React, { useState } from 'react';
import { Card as MantineCard } from '@mantine/core';
import type { CardProps as MantineCardProps } from '@mantine/core';
import { useWidgetTheme } from '../theme/ThemeProvider';

export interface CardProps extends Omit<MantineCardProps, 'padding'> {
  children: React.ReactNode;
  selectable?: boolean;
  selected?: boolean;
  onClick?: () => void;
  padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shadow?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  withBorder?: boolean;
  component?: any;
  style?: React.CSSProperties;
}

export interface CardSectionProps {
  children: React.ReactNode;
  withBorder?: boolean;
  inheritPadding?: boolean;
  component?: any;
  py?: string | number;
  px?: string | number;
  mt?: string | number;
  mb?: string | number;
  style?: React.CSSProperties;
}

const CardSection: React.FC<CardSectionProps> = ({
  children,
  withBorder,
  inheritPadding,
  component,
  py,
  px,
  mt,
  mb,
  style,
}) => {
  return (
    <MantineCard.Section
      withBorder={withBorder}
      inheritPadding={inheritPadding}
      component={component}
      py={py}
      px={px}
      mt={mt}
      mb={mb}
      style={style}
    >
      {children}
    </MantineCard.Section>
  );
};

const PADDING_MAP = {
  xs: 'xs',
  sm: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
} as const;

const CardComponent: React.FC<CardProps> & { Section: typeof CardSection } = ({
  children,
  selectable = false,
  selected = false,
  onClick,
  padding = 'md',
  shadow = 'sm',
  withBorder = false,
  component,
  style,
  ...rest
}) => {
  const theme = useWidgetTheme();
  const [isHovered, setIsHovered] = useState(false);

  const selectedStyles: React.CSSProperties = selected
    ? {
        border: `2px solid ${theme.interactiveColor}`,
        backgroundColor: theme.themeStyle.selectedBgTint
          ? `${theme.interactiveColor}08`
          : undefined,
      }
    : {};

  const hoverStyles: React.CSSProperties =
    selectable && isHovered && !selected
      ? {
          transform: 'translateY(-2px)',
          boxShadow: '0 6px 16px rgba(0, 0, 0, 0.12)',
        }
      : {};

  return (
    <MantineCard
      padding={PADDING_MAP[padding]}
      shadow={shadow}
      radius={theme.roundness.card}
      withBorder={withBorder || selected}
      component={component}
      onClick={onClick}
      onMouseEnter={() => selectable && setIsHovered(true)}
      onMouseLeave={() => selectable && setIsHovered(false)}
      style={{
        cursor: selectable ? 'pointer' : 'default',
        transition: 'all 0.2s ease',
        ...selectedStyles,
        ...hoverStyles,
        ...style,
      }}
      {...rest}
    >
      {children}
    </MantineCard>
  );
};

CardComponent.Section = CardSection;

export const Card = CardComponent;
