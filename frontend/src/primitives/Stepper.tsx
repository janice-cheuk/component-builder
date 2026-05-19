import React from 'react';
import { Box } from '@mantine/core';
import { useWidgetTheme } from '../theme/ThemeProvider';
import { IconCheck } from '@tabler/icons-react';

export interface StepperStep {
  label: string;
  description?: string;
}

export interface StepperProps {
  steps: StepperStep[];
  activeStep: number; // 0-indexed
  completedSteps?: number[]; // array of completed step indices
  orientation?: 'horizontal' | 'vertical';
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  activeStep,
  completedSteps = [],
  orientation = 'horizontal',
}) => {
  const theme = useWidgetTheme();

  const getStepState = (index: number): 'completed' | 'active' | 'inactive' => {
    if (completedSteps.includes(index)) return 'completed';
    if (index === activeStep) return 'active';
    return 'inactive';
  };

  const getStepStyles = (state: string): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      width: 32,
      height: 32,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 14,
      fontWeight: 600,
      transition: 'all 0.2s ease',
    };

    switch (state) {
      case 'completed':
        return {
          ...baseStyles,
          backgroundColor: theme.interactiveColor,
          color: theme.textOnInteractive,
        };
      case 'active':
        return {
          ...baseStyles,
          backgroundColor: theme.interactiveColor,
          color: theme.textOnInteractive,
          boxShadow: `0 0 0 4px ${theme.interactiveColor}33`,
        };
      case 'inactive':
        return {
          ...baseStyles,
          backgroundColor: '#E8EAED',
          color: '#9CA3AF',
        };
      default:
        return baseStyles;
    }
  };

  const getConnectorStyles = (fromState: string, toState: string): React.CSSProperties => {
    const isCompleted = fromState === 'completed' && (toState === 'completed' || toState === 'active');

    return {
      flex: 1,
      height: 2,
      backgroundColor: isCompleted ? theme.interactiveColor : '#E8EAED',
      transition: 'background-color 0.2s ease',
      margin: orientation === 'horizontal' ? '0 8px' : '8px 0',
      ...(orientation === 'vertical' ? {
        width: 2,
        height: 40,
        marginLeft: 15,
      } : {}),
    };
  };

  if (orientation === 'vertical') {
    return (
      <Box>
        {steps.map((step, index) => {
          const state = getStepState(index);
          const nextState = index < steps.length - 1 ? getStepState(index + 1) : 'inactive';

          return (
            <Box key={index}>
              <Box style={{ display: 'flex', alignItems: 'flex-start' }}>
                {/* Step circle */}
                <Box style={getStepStyles(state)}>
                  {state === 'completed' ? (
                    <IconCheck size={18} />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </Box>

                {/* Step content */}
                <Box style={{ marginLeft: 12, flex: 1 }}>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: state === 'active' ? 600 : 500,
                      color: state === 'inactive' ? '#9CA3AF' : '#25252A',
                    }}
                  >
                    {step.label}
                  </div>
                  {step.description && (
                    <div
                      style={{
                        fontSize: 12,
                        color: '#6B7280',
                        marginTop: 4,
                      }}
                    >
                      {step.description}
                    </div>
                  )}
                </Box>
              </Box>

              {/* Connector */}
              {index < steps.length - 1 && (
                <Box style={getConnectorStyles(state, nextState)} />
              )}
            </Box>
          );
        })}
      </Box>
    );
  }

  // Horizontal orientation
  return (
    <Box style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
      {steps.map((step, index) => {
        const state = getStepState(index);
        const nextState = index < steps.length - 1 ? getStepState(index + 1) : 'inactive';

        return (
          <React.Fragment key={index}>
            {/* Step */}
            <Box style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {/* Step circle */}
              <Box style={getStepStyles(state)}>
                {state === 'completed' ? (
                  <IconCheck size={18} />
                ) : (
                  <span>{index + 1}</span>
                )}
              </Box>

              {/* Step label */}
              <div
                style={{
                  fontSize: 12,
                  fontWeight: state === 'active' ? 600 : 500,
                  color: state === 'inactive' ? '#9CA3AF' : '#25252A',
                  marginTop: 8,
                  textAlign: 'center',
                  maxWidth: 100,
                }}
              >
                {step.label}
              </div>
            </Box>

            {/* Connector */}
            {index < steps.length - 1 && (
              <Box style={getConnectorStyles(state, nextState)} />
            )}
          </React.Fragment>
        );
      })}
    </Box>
  );
};
