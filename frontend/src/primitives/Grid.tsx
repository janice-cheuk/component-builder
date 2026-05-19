import React from 'react';
import { Box } from '@mantine/core';
import { useWidgetTheme } from '../theme/ThemeProvider';

export interface GridCell {
  id: string;
  row: string;
  col: number;
  state: 'available' | 'occupied' | 'selected' | 'premium';
  label?: string;
}

export interface GridProps {
  cells: GridCell[];
  rows: string[]; // e.g., ["A", "B", "C", "D"]
  columns: number; // e.g., 6
  aisleAfter?: number[]; // e.g., [3] means aisle after column 3
  onCellClick?: (cell: GridCell) => void;
  legend?: boolean;
}

export const Grid: React.FC<GridProps> = ({
  cells,
  rows,
  columns,
  aisleAfter = [],
  onCellClick,
  legend = true,
}) => {
  const theme = useWidgetTheme();

  const getCellByPosition = (row: string, col: number) => {
    return cells.find((c) => c.row === row && c.col === col);
  };

  const getCellStyles = (state: string, isClickable: boolean): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      width: 40,
      height: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: `${theme.roundness.button}px`,
      fontSize: 14,
      fontWeight: 500,
      cursor: isClickable ? 'pointer' : 'default',
      transition: 'all 0.2s ease',
      border: '1px solid rgba(0, 0, 0, 0.1)',
    };

    switch (state) {
      case 'available':
        return {
          ...baseStyles,
          backgroundColor: '#FFFFFF',
          color: '#25252A',
          ':hover': isClickable ? {
            backgroundColor: '#F4F6F8',
            transform: 'scale(1.05)',
          } : {},
        };
      case 'occupied':
        return {
          ...baseStyles,
          backgroundColor: '#E8EAED',
          color: '#9CA3AF',
          cursor: 'not-allowed',
        };
      case 'selected':
        return {
          ...baseStyles,
          backgroundColor: theme.interactiveColor,
          color: theme.textOnInteractive,
          border: `2px solid ${theme.interactiveColor}`,
        };
      case 'premium':
        return {
          ...baseStyles,
          backgroundColor: '#FEF3C7',
          color: '#92400E',
          border: '1px solid #FCD34D',
        };
      default:
        return baseStyles;
    }
  };

  return (
    <Box>
      {/* Grid */}
      <Box style={{ display: 'inline-block' }}>
        {/* Column headers */}
        <Box style={{ display: 'flex', marginBottom: 8, paddingLeft: 40 }}>
          {Array.from({ length: columns }, (_, i) => i + 1).map((col) => (
            <React.Fragment key={col}>
              <Box
                style={{
                  width: 40,
                  textAlign: 'center',
                  fontSize: 12,
                  color: '#6B7280',
                  fontWeight: 600,
                }}
              >
                {col}
              </Box>
              {aisleAfter.includes(col) && (
                <Box style={{ width: 20 }} /> // Aisle gap
              )}
            </React.Fragment>
          ))}
        </Box>

        {/* Rows */}
        {rows.map((row) => (
          <Box key={row} style={{ display: 'flex', marginBottom: 8, alignItems: 'center' }}>
            {/* Row label */}
            <Box
              style={{
                width: 32,
                textAlign: 'center',
                fontSize: 14,
                fontWeight: 600,
                color: '#6B7280',
                marginRight: 8,
              }}
            >
              {row}
            </Box>

            {/* Cells */}
            {Array.from({ length: columns }, (_, i) => i + 1).map((col) => {
              const cell = getCellByPosition(row, col);
              if (!cell) return <Box key={col} style={{ width: 40, height: 40 }} />;

              const isClickable = cell.state === 'available' || cell.state === 'selected';

              return (
                <React.Fragment key={col}>
                  <Box
                    onClick={() => isClickable && onCellClick?.(cell)}
                    style={getCellStyles(cell.state, isClickable)}
                    onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
                      if (isClickable && cell.state === 'available') {
                        e.currentTarget.style.backgroundColor = '#F4F6F8';
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }
                    }}
                    onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
                      if (isClickable && cell.state === 'available') {
                        e.currentTarget.style.backgroundColor = '#FFFFFF';
                        e.currentTarget.style.transform = 'scale(1)';
                      }
                    }}
                  >
                    {cell.label || `${row}${col}`}
                  </Box>
                  {aisleAfter.includes(col) && (
                    <Box style={{ width: 20 }} /> // Aisle gap
                  )}
                </React.Fragment>
              );
            })}
          </Box>
        ))}
      </Box>

      {/* Legend */}
      {legend && (
        <Box style={{ display: 'flex', gap: 16, marginTop: 24, flexWrap: 'wrap' }}>
          {[
            { state: 'available', label: 'Available' },
            { state: 'selected', label: 'Selected' },
            { state: 'occupied', label: 'Occupied' },
            { state: 'premium', label: 'Premium' },
          ].map((item) => (
            <Box key={item.state} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Box
                style={{
                  ...getCellStyles(item.state, false),
                  width: 24,
                  height: 24,
                  fontSize: 0,
                }}
              />
              <span style={{ fontSize: 14, color: '#6B7280' }}>{item.label}</span>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};
