import React, { useState } from 'react';
import { Box } from '@mantine/core';
import { useWidgetTheme } from '../theme/ThemeProvider';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';

export interface CarouselSlide {
  id: string;
  image: string;
  caption?: string;
  alt?: string;
}

export interface CarouselProps {
  slides: CarouselSlide[];
  autoPlay?: boolean;
  interval?: number; // milliseconds
  showDots?: boolean;
  showArrows?: boolean;
  height?: number;
}

export const Carousel: React.FC<CarouselProps> = ({
  slides,
  autoPlay = false,
  interval = 3000,
  showDots = true,
  showArrows = true,
  height = 300,
}) => {
  const theme = useWidgetTheme();
  const [currentIndex, setCurrentIndex] = useState(0);

  React.useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  if (slides.length === 0) {
    return null;
  }

  const currentSlide = slides[currentIndex];

  return (
    <Box style={{ position: 'relative', width: '100%' }}>
      {/* Main Image */}
      <Box
        style={{
          position: 'relative',
          width: '100%',
          height: `${height}px`,
          overflow: 'hidden',
          borderRadius: `${theme.roundness.card}px`,
          backgroundColor: '#F4F6F8',
        }}
      >
        <img
          src={currentSlide.image}
          alt={currentSlide.alt || currentSlide.caption || `Slide ${currentIndex + 1}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Caption */}
        {currentSlide.caption && (
          <Box
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '12px 16px',
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: '#FFFFFF',
              fontSize: 14,
            }}
          >
            {currentSlide.caption}
          </Box>
        )}

        {/* Navigation Arrows */}
        {showArrows && slides.length > 1 && (
          <>
            <Box
              component="button"
              onClick={goToPrevious}
              style={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                borderRadius: '50%',
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              }}
            >
              <IconChevronLeft size={20} color="#25252A" />
            </Box>

            <Box
              component="button"
              onClick={goToNext}
              style={{
                position: 'absolute',
                right: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                borderRadius: '50%',
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              }}
            >
              <IconChevronRight size={20} color="#25252A" />
            </Box>
          </>
        )}
      </Box>

      {/* Dot Indicators */}
      {showDots && slides.length > 1 && (
        <Box
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 8,
            marginTop: 12,
          }}
        >
          {slides.map((_, index) => (
            <Box
              key={index}
              component="button"
              onClick={() => goToSlide(index)}
              style={{
                width: index === currentIndex ? 24 : 8,
                height: 8,
                borderRadius: 4,
                border: 'none',
                backgroundColor: index === currentIndex ? theme.interactiveColor : '#D1D5DB',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                padding: 0,
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </Box>
      )}
    </Box>
  );
};
