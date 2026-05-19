import React, { useState } from 'react';
import { IconPlus, IconChevronDown, IconSparkles } from '@tabler/icons-react';
import type { WidgetConfig } from '../types';

export const ComponentBuilder: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [config, setConfig] = useState<WidgetConfig>({
    theme: 'vibrant',
    brandColor: '#205AE3',
    roundness: 'oval',
    fontFamily: 'Inter',
    fontSize: 'md',
  });
  const [isGenerating, setIsGenerating] = useState(false);

  // Apply styles to root
  React.useEffect(() => {
    const root = document.getElementById('root');
    if (root) {
      const originalStyles = {
        width: root.style.width,
        maxWidth: root.style.maxWidth,
        margin: root.style.margin,
        border: root.style.border,
        textAlign: root.style.textAlign,
      };

      root.style.width = '100vw';
      root.style.maxWidth = '100vw';
      root.style.margin = '0';
      root.style.border = 'none';
      root.style.textAlign = 'left';

      return () => {
        root.style.width = originalStyles.width;
        root.style.maxWidth = originalStyles.maxWidth;
        root.style.margin = originalStyles.margin;
        root.style.border = originalStyles.border;
        root.style.textAlign = originalStyles.textAlign;
      };
    }
  }, []);

  const handleBuildComponent = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    // TODO: Connect to backend API
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 70px)',
      backgroundColor: '#EBF0F5',
      fontFamily: 'Inter, system-ui, sans-serif',
      padding: '40px 63px 63px 63px',
    }}>
        {/* Page Title */}
        <div style={{
          fontSize: 24,
          fontWeight: 600,
          color: '#25252A',
          marginBottom: 24,
          lineHeight: '37.2px',
        }}>
          Create a component for your chat widget
        </div>

        {/* Prompt Input Box */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1.5px solid #DEE5EB',
          borderRadius: 24,
          padding: '13.5px 13.5px 13.5px 25.5px',
          marginBottom: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          width: 615,
        }}>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Start building a widget"
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              resize: 'none',
              fontSize: 14,
              color: '#25252A',
              fontFamily: 'Inter, system-ui, sans-serif',
              backgroundColor: 'transparent',
              minHeight: 36,
              lineHeight: '21.7px',
            }}
            onFocus={(e) => e.target.style.color = '#25252A'}
            onBlur={(e) => !e.target.value && (e.target.style.color = '#A1B0B7')}
          />

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <button style={{
              width: 24,
              height: 24,
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              padding: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <IconPlus size={16} color="#25252A" />
            </button>

            <button
              onClick={handleBuildComponent}
              disabled={!prompt.trim() || isGenerating}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#205AE3',
                border: '1px solid #205AE3',
                borderRadius: 16,
                padding: '4px 16px',
                fontSize: 14,
                fontWeight: 600,
                cursor: prompt.trim() && !isGenerating ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                opacity: prompt.trim() && !isGenerating ? 1 : 0.6,
              }}
            >
              <IconSparkles size={16} />
              {isGenerating ? 'Building...' : 'Build Widget'}
            </button>
          </div>
        </div>

        {/* Configuration Card */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '2px solid #DEE5EB',
          borderRadius: 12,
          padding: 32,
          width: 615,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}>
          {/* Theme Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '0 8px' }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#25252A', lineHeight: 1.55 }}>
              Theme
            </div>
            <div style={{ fontSize: 12, fontWeight: 425, color: '#5D666F', lineHeight: 1.55 }}>
              Choose visual theme that fits your brand
            </div>

            <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
              {/* Vibrant Theme */}
              <div
                onClick={() => setConfig({ ...config, theme: 'vibrant' })}
                style={{
                  width: 159.333,
                  padding: '12px 16px',
                  border: config.theme === 'vibrant' ? '2px solid #205AE3' : '1px solid #DEE5EB',
                  borderRadius: 8,
                  cursor: 'pointer',
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{
                  width: 127,
                  height: 72,
                  borderRadius: 4,
                  backgroundColor: '#F0F0F0',
                  backgroundImage: 'linear-gradient(to bottom, #205AE3 20%, #EBF0F5 20%)',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    position: 'absolute',
                    bottom: 20,
                    left: 10,
                    right: 10,
                    height: 8,
                    backgroundColor: '#205AE3',
                    borderRadius: 4,
                  }} />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 550, color: config.theme === 'vibrant' ? '#205AE3' : '#25252A', lineHeight: 1.55 }}>
                    Vibrant
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 425, color: config.theme === 'vibrant' ? '#205AE3' : '#5D666F', lineHeight: 1.55 }}>
                    High color usage for brand visibility.
                  </div>
                </div>
              </div>

              {/* Minimalist Theme */}
              <div
                onClick={() => setConfig({ ...config, theme: 'minimalist' })}
                style={{
                  width: 159.333,
                  padding: '12px 16px',
                  border: config.theme === 'minimalist' ? '2px solid #205AE3' : '1px solid #DEE5EB',
                  borderRadius: 8,
                  cursor: 'pointer',
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{
                  width: 127,
                  height: 72,
                  borderRadius: 4,
                  backgroundColor: '#F8F9FA',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid #DEE5EB',
                }}>
                  <div style={{
                    position: 'absolute',
                    bottom: 20,
                    left: 10,
                    right: 10,
                    height: 8,
                    backgroundColor: '#205AE3',
                    borderRadius: 4,
                  }} />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 550, color: '#25252A', lineHeight: 1.55 }}>
                    Minimalist
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 425, color: '#5D666F', lineHeight: 1.55 }}>
                    Light color usage for a soft, neutral feel.
                  </div>
                </div>
              </div>

              {/* Glass Theme */}
              <div
                onClick={() => setConfig({ ...config, theme: 'glass' })}
                style={{
                  width: 159.333,
                  padding: '12px 16px',
                  border: config.theme === 'glass' ? '2px solid #205AE3' : '1px solid #DEE5EB',
                  borderRadius: 8,
                  cursor: 'pointer',
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{
                  width: 127,
                  height: 72,
                  borderRadius: 4,
                  backgroundColor: 'rgba(245,242,239,0.8)',
                  backdropFilter: 'blur(10px)',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid #E5E5E5',
                }}>
                  <div style={{
                    position: 'absolute',
                    bottom: 20,
                    left: 10,
                    right: 10,
                    height: 8,
                    backgroundColor: '#25252A',
                    borderRadius: 4,
                  }} />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 550, color: '#25252A', lineHeight: 1.55 }}>
                    Glass
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 425, color: '#5D666F', lineHeight: 1.55 }}>
                    Modern design with a universal feel.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Brand Color */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '0 8px' }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#25252A', lineHeight: 1.55 }}>
              Brand Color
            </div>

            <div style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #DEE5EB',
              borderRadius: 8,
              padding: '1px 13px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              height: 58,
            }}>
              <input
                type="color"
                value={config.brandColor}
                onChange={(e) => setConfig({ ...config, brandColor: e.target.value })}
                style={{
                  width: 32,
                  height: 32,
                  border: '1px solid #DEE5EB',
                  borderRadius: 4,
                  cursor: 'pointer',
                }}
              />
              <div style={{ fontSize: 14, color: '#5D666F' }}>
                {config.brandColor.toUpperCase()}
              </div>
            </div>
          </div>

          {/* UI Roundness */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '0 8px' }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#25252A', lineHeight: 1.55 }}>
              UI Roundness
            </div>
            <div style={{ fontSize: 12, fontWeight: 425, color: '#5D666F', lineHeight: 1.55 }}>
              Choose how rounded or squared the UI elements appear
            </div>

            <div style={{
              backgroundColor: '#EBF0F5',
              borderRadius: 8,
              padding: 4,
              display: 'flex',
              gap: 4,
            }}>
              {[
                { value: 'circle', label: 'Circle', subtitle: 'Ultra rounded' },
                { value: 'oval', label: 'Oval', subtitle: 'Modern rounded' },
                { value: 'rectangle', label: 'Rectangle', subtitle: 'Subtly rounded' },
                { value: 'square', label: 'Square', subtitle: 'Flat and sharp' },
              ].map((option) => (
                <div
                  key={option.value}
                  onClick={() => setConfig({ ...config, roundness: option.value as any })}
                  style={{
                    flex: 1,
                    padding: '4px 16px',
                    backgroundColor: config.roundness === option.value ? '#FFFFFF' : 'transparent',
                    borderRadius: 8,
                    cursor: 'pointer',
                    textAlign: 'center',
                  }}
                >
                  <div style={{
                    fontSize: 14,
                    fontWeight: 550,
                    color: config.roundness === option.value ? '#205AE3' : '#25252A',
                    lineHeight: 1.55,
                  }}>
                    {option.label}
                  </div>
                  <div style={{
                    fontSize: 12,
                    fontWeight: 425,
                    color: config.roundness === option.value ? '#205AE3' : '#5D666F',
                    lineHeight: 1.55,
                  }}>
                    {option.subtitle}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '0 8px' }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#25252A', lineHeight: 1.55, marginBottom: 8 }}>
              Typography
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              {/* Font Family */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#25252A', whiteSpace: 'nowrap' }}>
                  Font Family:
                </div>
                <div style={{ position: 'relative', width: 162 }}>
                  <select
                    value={config.fontFamily}
                    onChange={(e) => setConfig({ ...config, fontFamily: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      fontSize: 14,
                      border: 'none',
                      backgroundColor: '#FFFFFF',
                      cursor: 'pointer',
                      appearance: 'none',
                      color: '#25252A',
                    }}
                  >
                    <option value="Inter">Inter</option>
                    <option value="Roboto">Roboto</option>
                    <option value="Arial">Arial</option>
                  </select>
                  <IconChevronDown
                    size={14}
                    style={{
                      position: 'absolute',
                      right: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      pointerEvents: 'none',
                    }}
                  />
                </div>
              </div>

              {/* Font Size */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#25252A', whiteSpace: 'nowrap' }}>
                  Font Size:
                </div>
                <div style={{ position: 'relative', width: 161 }}>
                  <select
                    value={config.fontSize}
                    onChange={(e) => setConfig({ ...config, fontSize: e.target.value as any })}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      fontSize: 14,
                      border: 'none',
                      backgroundColor: '#FFFFFF',
                      cursor: 'pointer',
                      appearance: 'none',
                      color: '#25252A',
                    }}
                  >
                    <option value="sm">Small</option>
                    <option value="md">Medium</option>
                    <option value="lg">Large</option>
                  </select>
                  <IconChevronDown
                    size={14}
                    style={{
                      position: 'absolute',
                      right: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      pointerEvents: 'none',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
};
