import React, { useState, useRef } from 'react';
import { IconPlus, IconChevronDown, IconSparkles } from '@tabler/icons-react';
import type { WidgetConfig } from '../types';
import { WidgetThemeProvider } from '../theme/ThemeProvider';
import * as Primitives from '../primitives';
import * as Babel from '@babel/standalone';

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
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [introComplete, setIntroComplete] = useState(false);
  const [activeTab, setActiveTab] = useState<'visual' | 'code'>('visual');
  const lottieRef = useRef<any>(null);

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
    setError(null);
    setIntroComplete(false);

    try {
      const response = await fetch('http://localhost:3003/api/generate-widget', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          config,
          model: 'claude', // Default to Claude
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate widget');
      }

      const data = await response.json();
      setGeneratedCode(data.code);
    } catch (err: any) {
      console.error('Error generating widget:', err);
      setError(err.message || 'Failed to generate widget. Make sure the backend server is running.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 70px)',
      backgroundColor: '#EBF0F5',
      fontFamily: 'Inter, system-ui, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      padding: '40px 63px 63px 63px',
    }}>
      {/* Hero Text - Full Width */}
      <div style={{
        fontSize: 24,
        fontWeight: 600,
        color: '#25252A',
        marginBottom: 24,
        lineHeight: '37.2px',
      }}>
        Create a component for your chat widget
      </div>

      {/* Two Column Layout */}
      <div style={{
        display: 'flex',
        gap: 24,
        flex: 1,
      }}>
        {/* Left Column - Configuration */}
        <div style={{
          flex: '0 0 580px',
        }}>

          {/* Prompt Input Box */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1.5px solid #DEE5EB',
            borderRadius: 16,
            padding: '13.5px 13.5px 13.5px 25.5px',
            marginBottom: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            transition: 'border-color 0.2s ease',
          }}
        onFocus={(e) => e.currentTarget.style.borderColor = '#205AE3'}
        onBlur={(e) => e.currentTarget.style.borderColor = '#DEE5EB'}
        >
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
              color: prompt ? '#25252A' : '#A1B0B7',
              fontFamily: 'Inter, system-ui, sans-serif',
              backgroundColor: 'transparent',
              minHeight: 36,
              lineHeight: '21.7px',
            }}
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
                backgroundColor: !prompt.trim() || isGenerating ? '#E8EAED' : '#205AE3',
                color: !prompt.trim() || isGenerating ? '#9CA3AF' : '#FFFFFF',
                border: !prompt.trim() || isGenerating ? '1px solid rgba(0, 0, 0, 0.08)' : 'none',
                borderRadius: 16,
                padding: '4px 16px',
                fontSize: 14,
                fontWeight: 600,
                cursor: prompt.trim() && !isGenerating ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                opacity: !prompt.trim() || isGenerating ? 0.6 : 1,
                transition: 'background-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                if (prompt.trim() && !isGenerating) {
                  e.currentTarget.style.backgroundColor = '#1a4ab8';
                }
              }}
              onMouseLeave={(e) => {
                if (prompt.trim() && !isGenerating) {
                  e.currentTarget.style.backgroundColor = '#205AE3';
                }
              }}
              onMouseDown={(e) => {
                if (prompt.trim() && !isGenerating) {
                  e.currentTarget.style.backgroundColor = '#15397d';
                }
              }}
              onMouseUp={(e) => {
                if (prompt.trim() && !isGenerating) {
                  e.currentTarget.style.backgroundColor = '#1a4ab8';
                }
              }}
            >
              <IconSparkles size={16} />
              {isGenerating ? 'Building...' : 'Build Component'}
            </button>
          </div>
        </div>

          {/* Configuration Card */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '2px solid #DEE5EB',
            borderRadius: 16,
            padding: 32,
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
                  flex: 1,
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
                  width: '100%',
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
                  flex: 1,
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
                  width: '100%',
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
                  flex: 1,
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
                  width: '100%',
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

        {/* Right Column - Preview */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
        }}>
        <div style={{
          flex: 1,
          backgroundColor: '#FFFFFF',
          border: '2px solid #DEE5EB',
          borderRadius: 16,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'auto',
        }}>
          {/* Tabs - only show when code is generated */}
          {generatedCode && !error && (
            <div style={{
              display: 'flex',
              borderBottom: '1px solid #DEE5EB',
              padding: '0 16px',
            }}>
              <button
                onClick={() => setActiveTab('visual')}
                style={{
                  padding: '12px 16px',
                  fontSize: 14,
                  fontWeight: 550,
                  color: activeTab === 'visual' ? '#205AE3' : '#5D666F',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: activeTab === 'visual' ? '2px solid #205AE3' : '2px solid transparent',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                }}
              >
                Visual
              </button>
              <button
                onClick={() => setActiveTab('code')}
                style={{
                  padding: '12px 16px',
                  fontSize: 14,
                  fontWeight: 550,
                  color: activeTab === 'code' ? '#205AE3' : '#5D666F',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: activeTab === 'code' ? '2px solid #205AE3' : '2px solid transparent',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                }}
              >
                Code
              </button>
            </div>
          )}

          {/* Content area */}
          <div style={{
            flex: 1,
            padding: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {error ? (
            <div style={{
              textAlign: 'center',
              color: '#f03e3e',
            }}>
              <div style={{ fontSize: 16, fontWeight: 550, marginBottom: 8 }}>
                Error
              </div>
              <div style={{ fontSize: 14 }}>
                {error}
              </div>
            </div>
          ) : generatedCode && activeTab === 'code' ? (
            <pre style={{
              fontFamily: 'Monaco, Consolas, "Courier New", monospace',
              fontSize: 13,
              lineHeight: 1.5,
              color: '#25252A',
              backgroundColor: '#F8F9FA',
              border: '1px solid #DEE5EB',
              borderRadius: 8,
              padding: 16,
              margin: 0,
              overflow: 'auto',
              width: '100%',
              maxHeight: '100%',
            }}>
              {generatedCode}
            </pre>
          ) : generatedCode ? (
            <div style={{ width: '100%' }}>
              <WidgetThemeProvider config={config}>
                {renderGeneratedComponent(generatedCode)}
              </WidgetThemeProvider>
            </div>
          ) : isGenerating ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 44,
              maxWidth: 492,
            }}>
              {/* Text */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                width: '100%',
              }}>
                <div style={{
                  fontSize: 24,
                  fontWeight: 600,
                  color: '#5D666F',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  textAlign: 'center',
                }}>
                  Generating component
                </div>
                <div style={{
                  fontSize: 18,
                  fontWeight: 500,
                  color: '#A1B0B7',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  textAlign: 'center',
                }}>
                  This may take a few minutes...
                </div>
              </div>

              {/* Animated Progress Bar */}
              <div style={{
                width: '100%',
                height: 4,
                backgroundColor: '#EBF0F5',
                borderRadius: 123,
                overflow: 'hidden',
                position: 'relative',
              }}>
                <div style={{
                  position: 'absolute',
                  width: 126,
                  height: 4,
                  left: 0,
                  top: 0,
                  animation: 'slideProgress 2s infinite linear',
                }}>
                  <div style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    background: 'radial-gradient(ellipse at center, rgba(129,166,218,1) 0%, rgba(136,117,182,1) 21.635%, rgba(173,134,165,1) 35.337%, rgba(210,151,148,1) 49.038%, rgba(237,196,165,1) 66.346%, rgba(245,224,192,1) 82.212%, rgba(187,195,205,1) 91.106%, rgba(129,166,218,1) 100%)',
                  }} />
                </div>
              </div>
              <style>
                {`
                  @keyframes slideProgress {
                    0% {
                      transform: translateX(-126px);
                    }
                    100% {
                      transform: translateX(519px);
                    }
                  }
                `}
              </style>
            </div>
          ) : (
            <div style={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
            }}>
              {/* Empty State Illustration */}
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background card */}
                <rect x="15" y="25" width="90" height="70" rx="8" fill="#F8F9FA" stroke="#DEE5EB" strokeWidth="2"/>
                {/* Middle card */}
                <rect x="10" y="20" width="90" height="70" rx="8" fill="#FFFFFF" stroke="#DEE5EB" strokeWidth="2"/>
                {/* Front card */}
                <rect x="15" y="15" width="90" height="70" rx="8" fill="#FFFFFF" stroke="#DEE5EB" strokeWidth="2"/>
                {/* Plus icon */}
                <circle cx="60" cy="50" r="20" fill="#EBF0F5"/>
                <path d="M60 40V60M50 50H70" stroke="#A1B0B7" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <div style={{
                fontSize: 14,
                color: '#A1B0B7',
              }}>
                Your generated component will be displayed here
              </div>
            </div>
          )}
          </div>
        </div>
        </div>
      </div>
    </div>
  );

  function renderGeneratedComponent(code: string) {
    try {
      // Remove imports and export default
      const cleanCode = code
        .replace(/import\s+{[^}]*}\s+from\s+['"][^'"]+['"];?\n?/g, '')
        .replace(/import\s+[^'"]+\s+from\s+['"][^'"]+['"];?\n?/g, '')
        .replace(/export\s+default\s+/, '')
        .replace(/interface\s+\w+\s*{[^}]*}/g, '') // Remove interface definitions
        .trim();

      // Transform JSX and TypeScript to JS using Babel
      const transformedResult = Babel.transform(cleanCode, {
        presets: [
          ['typescript', { isTSX: true, allExtensions: true }],
          ['react', { runtime: 'classic' }]
        ],
        filename: 'generated.tsx',
      });

      const transformedCode = transformedResult.code || '';
      const cleanTransformed = transformedCode
        .replace(/["']use strict["'];?\s*/g, '')
        .trim()
        .replace(/;$/, '');

      const executableCode = `return (${cleanTransformed});`;

      // Create a function that has access to all primitives and React hooks
      const componentFunction = new Function(
        'React',
        'useState',
        'useEffect',
        'useRef',
        'useCallback',
        'useMemo',
        ...Object.keys(Primitives),
        executableCode
      );

      // Execute it with primitives and React hooks
      const Component = componentFunction(
        React,
        React.useState,
        React.useEffect,
        React.useRef,
        React.useCallback,
        React.useMemo,
        ...Object.values(Primitives)
      );

      return <Component />;
    } catch (err) {
      console.error('Error rendering component:', err);
      return (
        <div style={{ color: '#f03e3e', padding: 20 }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Failed to render component</div>
          <div style={{ fontSize: 14, fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>{String(err)}</div>
        </div>
      );
    }
  }
};
