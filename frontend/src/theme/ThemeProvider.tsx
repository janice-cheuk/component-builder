import React, { createContext, useContext, useMemo } from 'react';
import { MantineProvider, createTheme } from '@mantine/core';
import type { WidgetConfig } from '../types';
import { pickTextColor, darken, getInteractiveColor } from '../utils/colors';

// Roundness tokens (from chat widget config)
// Following Figma specs: Oval=16px, Circle=24px, Rectangle=12px, Square=4px for buttons
const ROUNDNESS_VALUES = {
  circle: {
    container: 24,
    button: 24,
    input: 24,
    card: 24,
  },
  oval: {
    container: 16,
    button: 16,
    input: 16,
    card: 16,
  },
  rectangle: {
    container: 12,
    button: 12,
    input: 12,
    card: 12,
  },
  square: {
    container: 4,
    button: 4,
    input: 4,
    card: 4,
  },
};

// Theme-specific styling
const THEME_STYLES = {
  vibrant: {
    cardShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    selectedBgTint: true, // Apply 5% brand color tint when selected
  },
  minimalist: {
    cardShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
    selectedBgTint: false,
  },
  glass: {
    cardShadow: 'none',
    selectedBgTint: false,
    backdropFilter: 'blur(12px)',
  },
};

export interface WidgetThemeTokens {
  brandColor: string;
  interactiveColor: string; // Brand color adjusted to ≥3:1 contrast
  interactiveHover: string;
  interactiveActive: string;
  textOnInteractive: string;
  textOnInteractiveActive: string;

  roundness: typeof ROUNDNESS_VALUES.oval;
  themeStyle: typeof THEME_STYLES.vibrant;

  // Theme-specific surfaces
  headerBg: string;
  userBubbleBg: string;
  textOnHeader: string;
  textOnUserBubble: string;
}

const WidgetThemeContext = createContext<WidgetThemeTokens | null>(null);

export const useWidgetTheme = () => {
  const context = useContext(WidgetThemeContext);
  if (!context) {
    throw new Error('useWidgetTheme must be used within WidgetThemeProvider');
  }
  return context;
};

interface WidgetThemeProviderProps {
  config: WidgetConfig;
  children: React.ReactNode;
}

export const WidgetThemeProvider: React.FC<WidgetThemeProviderProps> = ({ config, children }) => {
  const tokens = useMemo(() => {
    const { theme, brandColor, roundness } = config;
    const surfaceBg = '#FFFFFF';

    // Get interactive color (≥3:1 contrast)
    const interactiveColor = getInteractiveColor(brandColor, surfaceBg);
    const interactiveHover = darken(interactiveColor, 11);
    const interactiveActive = darken(interactiveColor, 17.5);

    // Auto-pick text colors
    const textOnInteractive = pickTextColor(interactiveColor);
    const textOnInteractiveActive = pickTextColor(interactiveActive);

    // Theme-specific surface colors
    let headerBg: string;
    let userBubbleBg: string;

    if (theme === 'vibrant') {
      headerBg = brandColor;
      userBubbleBg = brandColor;
    } else if (theme === 'minimalist') {
      headerBg = surfaceBg;
      userBubbleBg = brandColor;
    } else {
      // glass
      headerBg = 'rgba(255, 255, 255, 0.8)';
      userBubbleBg = '#3D3D47';
    }

    const textOnHeader = theme === 'vibrant' ? pickTextColor(headerBg) : '#25252A';
    const textOnUserBubble = pickTextColor(userBubbleBg);

    return {
      brandColor,
      interactiveColor,
      interactiveHover,
      interactiveActive,
      textOnInteractive,
      textOnInteractiveActive,
      roundness: ROUNDNESS_VALUES[roundness],
      themeStyle: THEME_STYLES[theme],
      headerBg,
      userBubbleBg,
      textOnHeader,
      textOnUserBubble,
    };
  }, [config]);

  // Create Mantine theme from component config
  const mantineTheme = useMemo(() => {
    return createTheme({
      fontFamily: config.fontFamily,
      primaryColor: 'brand',
      colors: {
        brand: [
          tokens.brandColor,
          tokens.brandColor,
          tokens.brandColor,
          tokens.brandColor,
          tokens.brandColor,
          tokens.brandColor,
          tokens.interactiveColor,
          tokens.interactiveHover,
          tokens.interactiveActive,
          tokens.interactiveActive,
        ],
      },
      defaultRadius: tokens.roundness.container,
      fontSizes: {
        sm: '0.875rem',
        md: '1rem',
        lg: '1.125rem',
      },
    });
  }, [config, tokens]);

  return (
    <WidgetThemeContext.Provider value={tokens}>
      <MantineProvider theme={mantineTheme}>
        {children}
      </MantineProvider>
    </WidgetThemeContext.Provider>
  );
};
