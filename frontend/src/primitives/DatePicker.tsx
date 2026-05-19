import React from 'react';
import { DatePicker as MantineDatePicker } from '@mantine/dates';
import { useWidgetTheme } from '../theme/ThemeProvider';
import '@mantine/dates/styles.css';

export interface DatePickerProps {
  value?: Date;
  onChange?: (value: Date | null) => void;
  placeholder?: string;
  label?: string;
  minDate?: Date;
  maxDate?: Date;
  excludeDate?: (date: Date) => boolean;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  placeholder = 'Select date',
  label,
  minDate,
  maxDate,
  excludeDate,
}) => {
  const theme = useWidgetTheme();

  return (
    <MantineDatePicker
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      label={label}
      minDate={minDate}
      maxDate={maxDate}
      excludeDate={excludeDate}
      radius={theme.roundness.input}
      styles={{
        input: {
          borderColor: 'rgba(0, 0, 0, 0.1)',
          '&:focus': {
            borderColor: theme.interactiveColor,
          },
        },
        day: {
          borderRadius: `${theme.roundness.button}px`,
          '&[data-selected]': {
            backgroundColor: theme.interactiveColor,
            color: theme.textOnInteractive,
          },
          '&:hover': {
            backgroundColor: `${theme.interactiveColor}15`,
          },
        },
      }}
    />
  );
};
