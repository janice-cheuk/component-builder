import React, { useState } from 'react';
import { IconChevronLeft, IconPlus, IconChevronDown } from '@tabler/icons-react';
import { WidgetThemeProvider } from '../theme/ThemeProvider';
import type { WidgetConfig } from '../types';
import * as Primitives from '../primitives';
import primitiveLibrary from '../primitives/library.json';
import * as Babel from '@babel/standalone';

const { Card, Stack, Group, Text, Button, IconButton, Badge, SelectableListItem, Grid, Carousel, Stepper, DatePicker } = Primitives;

const COMPONENT_CATEGORIES = {
  'Controls': ['Button', 'IconButton', 'Badge', 'SelectableListItem', 'DatePicker'],
  'Layout': ['Card', 'Stack', 'Group', 'Grid'],
  'Typography': ['Text'],
  'Content': ['Carousel', 'Stepper'],
};

interface ComponentLibraryProps {
  config: WidgetConfig;
}

export const ComponentLibrary: React.FC<ComponentLibraryProps> = ({ config }) => {
  const [selectedComponent, setSelectedComponent] = useState<string>('Button');

  const component = primitiveLibrary[selectedComponent as keyof typeof primitiveLibrary];

  if (!component) {
    return <div>Component not found</div>;
  }

  // Apply styles to root when component mounts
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

  return (
    <div style={{
      display: 'flex',
      height: 'calc(100vh - 69px)',
      backgroundColor: '#EBF0F5',
      fontFamily: 'Inter, system-ui, sans-serif',
      overflow: 'hidden',
    }}>
      {/* Sidebar */}
      <div style={{
        width: 207,
        backgroundColor: '#EBF0F5',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        {/* Top Section */}
        <div>
          {/* Contents Header */}
          <div style={{ padding: '20px 16px 16px 16px' }}>
            <div style={{
              fontSize: 14,
              fontWeight: 600,
              color: '#25252A',
            }}>
              Contents
            </div>
          </div>

          {/* Component List */}
          <div style={{ paddingLeft: 16, paddingRight: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {Object.values(COMPONENT_CATEGORIES).flat().map((name) => (
              <div
                key={name}
                onClick={() => setSelectedComponent(name)}
                style={{ cursor: 'pointer' }}
              >
                <div style={{
                  padding: '5px 9px',
                  backgroundColor: selectedComponent === name ? '#FFFFFF' : 'transparent',
                  borderRadius: 8,
                  boxShadow: selectedComponent === name ? '0px 4px 8px 2px rgba(0,0,0,0.05)' : 'none',
                }}>
                  <div style={{
                    fontSize: 14,
                    fontWeight: selectedComponent === name ? 500 : 425,
                    color: '#25252A',
                  }}>
                    {name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Button */}
        <div style={{
          height: 56,
          backgroundColor: '#EBF0F5',
          borderTop: '1px solid #DEE5EB',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <IconChevronLeft size={18} color="#25252A" />
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Main Content Card */}
        <div style={{ padding: '0 35px 40px 35px', flex: 1, overflow: 'auto' }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #DEE5EB',
            borderRadius: 16,
            padding: 32,
            boxShadow: '0px 7px 3.5px rgba(0,0,0,0.04), 0px 10px 7.5px rgba(0,0,0,0.05), 0px 1px 1.5px rgba(0,0,0,0.05)',
          }}>
            {/* Header */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.0742 3.29346C12.8458 1.88895 15.1524 2.01133 16.3271 3.18604C17.2711 4.12998 17.5595 5.72981 16.8828 7.84521C16.7574 8.23243 16.4373 8.50549 16.043 8.56787C15.9805 8.57658 15.9263 8.58057 15.8682 8.58057C15.5319 8.58055 15.2179 8.42211 15.0117 8.14014C14.5137 7.45633 13.9497 6.79201 13.332 6.17432C13.1156 5.95793 12.8932 5.74909 12.667 5.54736C12.6939 5.54148 12.7211 5.53715 12.748 5.53174C12.9673 5.72748 13.1792 5.9219 13.3848 6.12744C14.0119 6.75462 14.5813 7.41719 15.0742 8.10107V8.1001C15.3923 8.54434 15.8641 8.52484 16.0361 8.49365C16.2585 8.45883 16.6602 8.30937 16.8096 7.82764C17.3903 6.01702 17.3087 4.28012 16.2744 3.24561C15.1231 2.09431 13.1806 2.13156 11.208 2.88232H11.1982L11.0938 2.92334C11.0703 2.93273 11.047 2.94206 11.0156 2.95361C10.9862 2.96447 10.9486 2.97846 10.9082 2.99463L10.918 3.04443L10.917 3.04639L10.918 3.04736L11.0215 3.5835C10.9333 3.62388 10.7962 3.68712 10.6406 3.76123C10.5874 3.65419 10.5488 3.54046 10.5469 3.45264C10.5726 3.34634 10.647 3.20021 10.6807 3.15674C10.7014 3.13372 10.7382 3.09904 10.7529 3.08643C10.78 3.06403 10.8034 3.04901 10.8105 3.04443C10.8207 3.03794 10.8293 3.03347 10.834 3.03076C10.8497 3.02175 10.8622 3.01518 10.8623 3.01514L10.8457 3.02295C10.8245 3.03265 10.7846 3.05035 10.7422 3.06982C10.6531 3.1107 10.5274 3.16829 10.3877 3.23486C10.1193 3.36275 9.77382 3.53503 9.52539 3.68506C8.54188 4.25293 7.56834 4.98099 6.67383 5.8208L6.29688 6.18604C5.30075 7.17552 4.44131 8.28722 3.79199 9.41846L3.625 9.70947L3.79297 10.0005C4.44156 11.1238 5.29976 12.2335 6.29395 13.228V13.229C7.28343 14.2251 8.39515 15.0846 9.52637 15.7339L9.53613 15.7397L9.53809 15.7407C9.53994 15.7417 9.5434 15.7437 9.54688 15.7456C9.55372 15.7494 9.5637 15.7544 9.57617 15.7612C9.60201 15.7753 9.63963 15.7961 9.68555 15.8208C9.77726 15.8702 9.90442 15.9378 10.0459 16.0112C10.3205 16.1537 10.678 16.3329 10.9316 16.4321V16.4312C13.01 17.2875 15.0742 17.3784 16.2803 16.1724C17.3159 15.1367 17.3891 13.3983 16.8154 11.5903L16.8105 11.5767C16.6354 11.0678 16.1828 10.9488 16.043 10.9233L16.0176 10.9185L15.9912 10.9165C15.8956 10.9078 15.4088 10.8629 15.083 11.314C14.7067 11.8297 14.2956 12.3314 13.8496 12.814L13.3916 13.2905L13.3867 13.2944C13.1843 13.5015 12.9677 13.6984 12.7441 13.897C12.7165 13.8912 12.6888 13.8857 12.6611 13.8794C12.894 13.6723 13.1227 13.4588 13.3447 13.2368C13.9665 12.615 14.5316 11.9578 15.0254 11.271C15.2601 10.95 15.6502 10.7867 16.0508 10.8481C16.444 10.9147 16.7575 11.1825 16.8828 11.5396V11.5405C17.5595 13.656 17.2711 15.2567 16.3271 16.2007C15.7362 16.7914 14.8851 17.1128 13.8037 17.1128C12.7189 17.1127 11.4375 16.7805 10.0732 16.0923L9.80957 15.9595L9.54688 16.0923C8.17809 16.7859 6.89683 17.1127 5.81738 17.1128C4.74194 17.1128 3.88462 16.7911 3.29395 16.2007C2.64944 15.5562 2.31902 14.5759 2.39258 13.3481C2.41452 13.378 2.43564 13.4088 2.45801 13.439C2.41468 14.4963 2.67348 15.4659 3.35059 16.1509L3.35352 16.1538C4.56143 17.3613 6.64334 17.2757 8.72852 16.4009L9.74414 15.9751L8.82129 15.3735C7.92017 14.7872 7.04065 14.0763 6.23535 13.271C5.65459 12.6902 5.12213 12.0645 4.64453 11.4194L4.64258 11.4165L4.58496 11.3394C4.56586 11.3139 4.54645 11.2887 4.52734 11.2632C4.41812 11.1175 4.31744 10.9756 4.22461 10.8306L4.21777 10.8198C3.87976 10.3159 3.61603 9.85574 3.40137 9.43896C1.99685 6.66739 2.11924 4.36074 3.29395 3.18604C4.46865 2.01133 6.77528 1.88894 9.54688 3.29346L9.81055 3.42725L10.0742 3.29346ZM5.83594 2.3501C4.87008 2.35014 3.99404 2.62515 3.3623 3.24854L2.94434 3.66162L2.99609 3.71338C2.1885 4.95006 2.34594 6.79043 3.11914 8.6333L3.54492 9.64893L4.14551 8.72607C4.73184 7.82498 5.44275 6.94543 6.24805 6.14014C7.05504 5.33955 7.93475 4.62271 8.83398 4.0376L9.75586 3.43799L8.74219 3.01123C7.71563 2.579 6.7208 2.3501 5.83594 2.3501Z" fill="#25252A" stroke="#25252A" strokeWidth="1.16667"/>
                </svg>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#25252A', lineHeight: 1.55 }}>
                  Component Primitives
                </div>
              </div>

              <div>
                <div style={{ fontSize: 24, fontWeight: 600, color: '#303030', lineHeight: 1.4, marginBottom: 8 }}>
                  {selectedComponent}
                </div>
                <div style={{ fontSize: 14, color: '#5D666F', lineHeight: 1.55, maxWidth: 800 }}>
                  {component.description}
                </div>
              </div>
            </div>

            {/* Theme Preview Boxes */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 48 }}>
              {/* Light Theme */}
              <div style={{
                flex: 1,
                backgroundColor: '#F8F9FA',
                border: '1px solid #DEE5EB',
                borderRadius: 8,
                padding: '105px 40px',
                minHeight: 353,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                position: 'relative',
              }}>
                <div style={{
                  position: 'absolute',
                  top: 9,
                  left: 15,
                  fontSize: 12,
                  color: '#A1B0B7',
                  fontFamily: 'monospace',
                  lineHeight: 1.55,
                }}>
                  theme = light
                </div>
                <WidgetThemeProvider config={config}>
                  {component.examples[0] && <ComponentExample code={component.examples[0].code} />}
                </WidgetThemeProvider>
              </div>

              {/* Dark Theme */}
              <div style={{
                width: 291,
                backgroundColor: '#17171E',
                border: '1px solid #3D3D47',
                borderRadius: 8,
                padding: '105px 40px',
                minHeight: 353,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                position: 'relative',
              }}>
                <div style={{
                  position: 'absolute',
                  top: 9,
                  left: 15,
                  fontSize: 12,
                  color: '#5D666F',
                  fontFamily: 'monospace',
                  lineHeight: 1.55,
                }}>
                  theme = dark
                </div>
                <WidgetThemeProvider config={config}>
                  {component.examples[0] && <ComponentExample code={component.examples[0].code} />}
                </WidgetThemeProvider>
              </div>

              {/* Light/Contrast Theme */}
              <div style={{
                width: 291,
                backgroundColor: '#F8F9FA',
                border: '1px solid #5D666F',
                borderRadius: 8,
                padding: '105px 40px',
                minHeight: 353,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                position: 'relative',
              }}>
                <div style={{
                  position: 'absolute',
                  top: 9,
                  left: 15,
                  fontSize: 12,
                  color: '#A1B0B7',
                  fontFamily: 'monospace',
                  lineHeight: 1.55,
                }}>
                  theme = light/contrast
                </div>
                <WidgetThemeProvider config={config}>
                  {component.examples[0] && <ComponentExample code={component.examples[0].code} />}
                </WidgetThemeProvider>
              </div>
            </div>

            {/* Properties Section */}
            <WidgetThemeProvider config={config}>
              <div style={{ paddingTop: 24 }}>
                <div style={{ fontSize: 24, fontWeight: 600, color: '#303030', lineHeight: 1.4, marginBottom: 24 }}>
                  Properties
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  {component.examples.map((example, idx) => {
                    const propertyInfo = getPropertyInfo(example.name, component.props);
                    return (
                      <div key={idx} style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                        {/* Left: Property Details */}
                        <div style={{ width: 320, flexShrink: 0 }}>
                          <div style={{ fontSize: 16, fontWeight: 600, color: '#25252A', lineHeight: 1.55, marginBottom: 8 }}>
                            {propertyInfo.title}
                          </div>
                          <div style={{ fontSize: 14, color: '#5D666F', lineHeight: 1.55 }}>
                            {propertyInfo.description}
                          </div>
                        </div>

                        {/* Right: Visual Preview */}
                        <div style={{ flex: 1 }}>
                          <div style={{
                            backgroundColor: '#F8F9FA',
                            border: '1px solid #DEE5EB',
                            borderRadius: 8,
                            padding: '96px 64px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            minHeight: 104,
                          }}>
                            <ComponentExample code={example.code} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </WidgetThemeProvider>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper function
const getPropertyInfo = (exampleName: string, props: any): { title: string; description: string } => {
  const titleMap: { [key: string]: string } = {
    'Button variants': 'Variant',
    'Button sizes': 'Size',
    'Button states': 'State',
    'Compact buttons': 'Compact',
    'Buttons with icons': 'Icons',
    'Focus ring (accessibility)': 'Focus Ring',
  };

  const propNameMap: { [key: string]: string } = {
    'Button variants': 'variant',
    'Button sizes': 'size',
    'Button states': 'disabled',
    'Compact buttons': 'compact',
    'Buttons with icons': 'leftIcon',
    'Focus ring (accessibility)': 'showFocusRing',
  };

  const title = titleMap[exampleName] || exampleName;
  const propName = propNameMap[exampleName];

  if (propName && props[propName]) {
    return { title, description: props[propName].description };
  }

  return { title, description: `Examples showing different ${exampleName.toLowerCase()}.` };
};

// Component Example Renderer
const ComponentExample: React.FC<{ code: string }> = ({ code }) => {
  try {
    const cleanCode = code.replace(/import\s+{[^}]*}\s+from\s+['"][^'"]+['"];?\n?/g, '').trim();
    const transformedResult = Babel.transform(cleanCode, {
      presets: [['react', { runtime: 'classic' }]],
      filename: 'example.jsx',
    });
    const transformedCode = transformedResult.code || '';
    const cleanTransformed = transformedCode.replace(/["']use strict["'];?\s*/g, '').trim().replace(/;$/, '');
    const executableCode = `return (${cleanTransformed});`;

    const renderFn = new Function(
      'React',
      'Card',
      'Stack',
      'Group',
      'Text',
      'Button',
      'Badge',
      'SelectableListItem',
      'Grid',
      'Carousel',
      'Stepper',
      'DatePicker',
      'IconPlus',
      'IconChevronDown',
      executableCode
    );

    const element = renderFn(
      React,
      Card,
      Stack,
      Group,
      Text,
      Button,
      Badge,
      SelectableListItem,
      Grid,
      Carousel,
      Stepper,
      DatePicker,
      IconPlus,
      IconChevronDown
    );

    return <>{element}</>;
  } catch (err) {
    console.error('Error rendering example:', err, code);
    return (
      <div style={{ color: 'red', fontSize: 14 }}>
        Error rendering example: {err instanceof Error ? err.message : String(err)}
      </div>
    );
  }
};
