import React, { useState, useRef, useCallback } from 'react';
import { useWidgetTheme } from '../theme/ThemeProvider';

export interface SliderMark {
  value: number;
  label?: string;
}

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  marks?: SliderMark[] | boolean;
  showTooltip?: boolean;
  onChange?: (value: number) => void;
  onChangeEnd?: (value: number) => void;
  range?: boolean;
  rangeValue?: [number, number];
  onRangeChange?: (value: [number, number]) => void;
  onRangeChangeEnd?: (value: [number, number]) => void;
  style?: React.CSSProperties;
}

export const Slider: React.FC<SliderProps> = ({
  value: controlledValue,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  marks,
  showTooltip = false,
  onChange,
  onChangeEnd,
  range = false,
  rangeValue: controlledRangeValue,
  onRangeChange,
  onRangeChangeEnd,
  style,
}) => {
  const theme = useWidgetTheme();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [internalRangeValue, setInternalRangeValue] = useState<[number, number]>([25, 75]);
  const [isDragging, setIsDragging] = useState(false);
  const [activeThumb, setActiveThumb] = useState<'start' | 'end' | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const value = controlledValue !== undefined ? controlledValue : internalValue;
  const rangeValue = controlledRangeValue !== undefined ? controlledRangeValue : internalRangeValue;

  const getValueFromPosition = useCallback((clientX: number): number => {
    if (!trackRef.current) return min;
    const rect = trackRef.current.getBoundingClientRect();
    const percentage = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const rawValue = min + percentage * (max - min);
    const steppedValue = Math.round(rawValue / step) * step;
    return Math.max(min, Math.min(max, steppedValue));
  }, [min, max, step]);

  const handleMouseDown = useCallback((e: React.MouseEvent, thumb?: 'start' | 'end') => {
    if (disabled) return;
    e.preventDefault();
    setIsDragging(true);
    setActiveThumb(thumb || null);

    if (range && thumb) {
      // Range slider - just set active thumb
      return;
    } else if (!range) {
      // Single slider - update value immediately
      const newValue = getValueFromPosition(e.clientX);
      if (controlledValue === undefined) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
    }
  }, [disabled, range, controlledValue, onChange, getValueFromPosition]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging || disabled) return;

    const newValue = getValueFromPosition(e.clientX);

    if (range) {
      const [start, end] = rangeValue;
      let newRange: [number, number] = [start, end];

      if (activeThumb === 'start') {
        newRange = [Math.min(newValue, end), end];
      } else if (activeThumb === 'end') {
        newRange = [start, Math.max(newValue, start)];
      }

      if (controlledRangeValue === undefined) {
        setInternalRangeValue(newRange);
      }
      onRangeChange?.(newRange);
    } else {
      if (controlledValue === undefined) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
    }
  }, [isDragging, disabled, range, rangeValue, activeThumb, controlledValue, controlledRangeValue, onChange, onRangeChange, getValueFromPosition]);

  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      setActiveThumb(null);
      if (range) {
        onRangeChangeEnd?.(rangeValue);
      } else {
        onChangeEnd?.(value);
      }
    }
  }, [isDragging, range, value, rangeValue, onChangeEnd, onRangeChangeEnd]);

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const percentage = ((value - min) / (max - min)) * 100;
  const startPercentage = ((rangeValue[0] - min) / (max - min)) * 100;
  const endPercentage = ((rangeValue[1] - min) / (max - min)) * 100;

  const getMarks = (): SliderMark[] => {
    if (!marks) return [];
    if (marks === true) {
      return [
        { value: min, label: `${min}%` },
        { value: min + (max - min) * 0.25, label: '25%' },
        { value: min + (max - min) * 0.5, label: '50%' },
        { value: min + (max - min) * 0.75, label: '75%' },
        { value: max, label: `${max}%` },
      ];
    }
    return marks;
  };

  const marksList = getMarks();

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        paddingTop: showTooltip ? '48px' : '0',
        paddingBottom: marksList.length > 0 ? '32px' : '0',
        ...style,
      }}
    >
      <div
        ref={trackRef}
        onMouseDown={(e) => !range && handleMouseDown(e)}
        style={{
          position: 'relative',
          height: '8px',
          backgroundColor: '#dee5eb',
          borderRadius: '16px',
          cursor: disabled ? 'not-allowed' : 'pointer',
        }}
      >
        {!range ? (
          <>
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                height: '8px',
                width: `${percentage}%`,
                backgroundColor: disabled ? '#a1b0b7' : theme.interactiveColor,
                borderRadius: '16px',
                pointerEvents: 'none',
              }}
            />
            <div
              onMouseDown={(e) => handleMouseDown(e)}
              style={{
                position: 'absolute',
                left: `${percentage}%`,
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: '20px',
                height: '20px',
                backgroundColor: 'white',
                border: disabled ? '2px solid #a1b0b7' : `2px solid ${theme.interactiveColor}`,
                borderRadius: '50%',
                cursor: disabled ? 'not-allowed' : 'grab',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                transition: 'box-shadow 0.15s ease',
              }}
            />
            {showTooltip && (
              <div
                style={{
                  position: 'absolute',
                  left: `${percentage}%`,
                  bottom: 'calc(100% + 12px)',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#25252a',
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '14px',
                  fontWeight: 425,
                  fontFamily: 'Inter, system-ui, sans-serif',
                  lineHeight: '1.55',
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                }}
              >
                {Math.round(value)}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '-4px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 0,
                    height: 0,
                    borderLeft: '4px solid transparent',
                    borderRight: '4px solid transparent',
                    borderTop: '4px solid #25252a',
                  }}
                />
              </div>
            )}
          </>
        ) : (
          <>
            <div
              style={{
                position: 'absolute',
                left: `${startPercentage}%`,
                top: 0,
                height: '8px',
                width: `${endPercentage - startPercentage}%`,
                backgroundColor: disabled ? '#a1b0b7' : theme.interactiveColor,
                borderRadius: '16px',
                pointerEvents: 'none',
              }}
            />
            <div
              onMouseDown={(e) => handleMouseDown(e, 'start')}
              style={{
                position: 'absolute',
                left: `${startPercentage}%`,
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: '20px',
                height: '20px',
                backgroundColor: 'white',
                border: disabled ? '2px solid #a1b0b7' : `2px solid ${theme.interactiveColor}`,
                borderRadius: '50%',
                cursor: disabled ? 'not-allowed' : 'grab',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                zIndex: activeThumb === 'start' ? 2 : 1,
              }}
            />
            {showTooltip && (
              <div
                style={{
                  position: 'absolute',
                  left: `${startPercentage}%`,
                  bottom: 'calc(100% + 12px)',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#25252a',
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '14px',
                  fontWeight: 425,
                  fontFamily: 'Inter, system-ui, sans-serif',
                  lineHeight: '1.55',
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                }}
              >
                {Math.round(rangeValue[0])}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '-4px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 0,
                    height: 0,
                    borderLeft: '4px solid transparent',
                    borderRight: '4px solid transparent',
                    borderTop: '4px solid #25252a',
                  }}
                />
              </div>
            )}
            <div
              onMouseDown={(e) => handleMouseDown(e, 'end')}
              style={{
                position: 'absolute',
                left: `${endPercentage}%`,
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: '20px',
                height: '20px',
                backgroundColor: 'white',
                border: disabled ? '2px solid #a1b0b7' : `2px solid ${theme.interactiveColor}`,
                borderRadius: '50%',
                cursor: disabled ? 'not-allowed' : 'grab',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                zIndex: activeThumb === 'end' ? 2 : 1,
              }}
            />
            {showTooltip && (
              <div
                style={{
                  position: 'absolute',
                  left: `${endPercentage}%`,
                  bottom: 'calc(100% + 12px)',
                  transform: 'translateX(-50%)',
                  backgroundColor: '#25252a',
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '14px',
                  fontWeight: 425,
                  fontFamily: 'Inter, system-ui, sans-serif',
                  lineHeight: '1.55',
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                }}
              >
                {Math.round(rangeValue[1])}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '-4px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 0,
                    height: 0,
                    borderLeft: '4px solid transparent',
                    borderRight: '4px solid transparent',
                    borderTop: '4px solid #25252a',
                  }}
                />
              </div>
            )}
          </>
        )}
      </div>
      {marksList.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: showTooltip ? '56px' : '8px',
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'space-between',
            pointerEvents: 'none',
          }}
        >
          {marksList.map((mark, index) => {
            const markPercentage = ((mark.value - min) / (max - min)) * 100;
            const isEndpoint = index === 0 || index === marksList.length - 1;
            return (
              <div
                key={mark.value}
                style={{
                  position: 'absolute',
                  left: `${markPercentage}%`,
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '14px',
                  opacity: isEndpoint ? 0 : 1,
                }}
              >
                <div
                  style={{
                    width: '4px',
                    height: '4px',
                    backgroundColor: '#a1b0b7',
                    borderRadius: '50%',
                  }}
                />
                {mark.label && (
                  <span
                    style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      fontSize: '12px',
                      fontWeight: 550,
                      lineHeight: '1.55',
                      color: '#a1b0b7',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {mark.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
