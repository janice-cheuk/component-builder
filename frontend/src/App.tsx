import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import { ComponentBuilder } from './components/ComponentBuilder';
import { ComponentLibrary } from './components/ComponentLibrary';
import { useState } from 'react';
import type { WidgetConfig } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<string | null>('library');
  const [config, setConfig] = useState<WidgetConfig>({
    theme: 'vibrant',
    brandColor: '#205AE3',
    roundness: 'oval',
    fontFamily: 'Inter',
    fontSize: 'md',
  });

  return (
    <MantineProvider>
      {/* Shared Navigation */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px 40px',
        backgroundColor: '#EBF0F5',
        fontFamily: 'Inter, system-ui, sans-serif',
        position: 'relative',
      }}>
        {/* Logo - Absolute positioned to left */}
        <div style={{
          position: 'absolute',
          left: 40,
          display: 'flex',
          alignItems: 'center',
        }}>
          <svg width="91" height="20" viewBox="0 0 91 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M80.3419 5.68429V4.17694H70.7315V5.68429L74.7039 5.68759V15.3892L76.3695 15.3859V5.68539H80.3419V5.68429Z" fill="#25252A"/>
            <path d="M49.8781 15.3871H58.0086V13.8798H51.4943V10.3252H56.554V8.88053H51.4943V5.68552H58.0086V5.68442V4.17816H49.8781V15.3871Z" fill="#25252A"/>
            <path d="M30.6421 5.3751C32.2506 5.3751 33.5501 6.20189 34.2813 7.58391L34.3143 7.64108L34.3725 7.6125L35.6611 6.95172L35.7238 6.91874L35.6908 6.85937C34.7046 4.987 32.8311 3.85126 30.6421 3.85126C27.3668 3.85126 24.793 6.40859 24.793 9.78062C24.793 13.1527 27.3668 15.71 30.6421 15.71C32.8311 15.71 34.7046 14.5732 35.6908 12.7019L35.7238 12.6414L35.6622 12.6095L34.3736 11.9488V11.9509L34.3132 11.9202L34.2813 11.9795C33.549 13.3616 32.2506 14.1883 30.6421 14.1883C28.1881 14.1883 26.3663 12.3061 26.3663 9.78172C26.3663 7.25737 28.1881 5.3751 30.6421 5.3751Z" fill="#25252A"/>
            <path d="M68.4271 10.1875H68.4293C67.8905 9.68393 67.1429 9.3387 66.2754 9.1364L64.0941 8.63945L63.9666 8.60976C63.3454 8.45584 62.9155 8.25464 62.6406 8.00836C62.3614 7.75768 62.2217 7.44434 62.2217 7.01665C62.2217 6.58896 62.4427 6.16457 62.866 5.86112C63.2948 5.55437 63.9314 5.35757 64.7285 5.35427C66.3722 5.34768 67.2572 6.18986 67.7685 7.38497L69.1329 6.68681C68.5513 4.97166 67.0736 3.85242 64.7439 3.85242C62.4141 3.85242 60.533 5.18166 60.533 7.07712C60.533 7.9325 60.8749 8.62735 61.4477 9.15289C62.0128 9.67074 62.7935 10.0171 63.6719 10.2172L65.5828 10.6493C66.3084 10.8153 66.8208 11.0286 67.1462 11.2968C67.4562 11.5519 67.6102 11.8653 67.6102 12.2874C67.6102 12.8844 67.3518 13.355 66.8922 13.686C66.4228 14.0235 65.7257 14.2269 64.8527 14.2269C63.9138 14.2269 63.1915 13.9685 62.6527 13.5573C62.1349 13.1626 61.838 12.7349 61.4708 11.9807L60.1482 12.658C60.699 14.3071 62.335 15.7122 64.8538 15.7122C67.3727 15.7122 69.3143 14.3357 69.3143 12.2413C69.3143 11.4046 68.9911 10.7141 68.4271 10.1875Z" fill="#25252A"/>
            <path d="M87.1904 5.23218C86.9243 4.48675 86.2438 4.00519 85.451 4.00519H85.4477C84.6539 4.00629 83.9734 4.48895 83.7095 5.23658L79.912 15.3879H81.6744L82.6485 12.8041H88.258L89.2354 15.3879H89.2365L91 15.389L87.1904 5.23218ZM83.2082 11.3265L85.307 5.52024C85.3598 5.37511 85.5654 5.37511 85.6171 5.52024L87.7016 11.3265H83.2082Z" fill="#25252A"/>
            <path d="M44.1632 10.9021C45.5012 10.7031 47.1339 9.45305 47.1339 7.5323C47.1339 5.61155 45.7574 4.17896 43.4188 4.17896H38.3438V15.3868H39.9446V10.7185C39.9446 10.5701 40.1238 10.4975 40.2271 10.6031L44.8954 15.3857H46.958L42.5778 10.9615C43.3705 10.9615 43.8355 10.945 44.161 10.9021H44.1632ZM39.9468 9.56519V5.68411L43.4199 5.68301C44.7492 5.68301 45.5012 6.44274 45.5012 7.5323C45.5012 8.62186 44.7492 9.56519 43.4199 9.56519H39.9468Z" fill="#25252A"/>
            <path d="M17.8961 7.58538C17.8466 7.70742 17.6817 7.72721 17.6036 7.62166C17.5333 7.52601 17.4904 7.46114 17.4904 7.46114C16.8197 6.41776 16.016 5.42385 15.1013 4.5091C14.3998 3.80765 13.65 3.17107 12.8705 2.61034L12.7836 2.55097L12.688 2.56637C12.1404 2.65212 11.6116 2.80825 11.1388 2.98526L10.9068 3.07322L11.1179 3.20515C12.1547 3.84393 13.153 4.63554 14.0645 5.54809C14.9056 6.38917 15.6433 7.30062 16.2557 8.25605C16.5789 8.7596 17.1265 9.05206 17.7081 9.05206C17.8114 9.05206 17.9159 9.04216 18.0203 9.02347C18.3469 8.9641 18.647 8.81457 18.8878 8.59248C19.1473 8.3528 19.3254 8.03836 19.4012 7.68433C19.6607 6.47713 19.6849 5.34799 19.4771 4.32659C19.2539 3.22934 18.7701 2.3014 18.0401 1.57246C17.0781 0.614832 15.7466 0.0738993 14.1887 0.00683252C12.8342 -0.0503392 11.3257 0.252011 9.80628 0.886397C8.28794 0.253111 6.77838 -0.0503392 5.42495 0.00683252C3.86702 0.0727999 2.53558 0.614832 1.57576 1.57466C0.614832 2.53558 0.0738993 3.86592 0.00683252 5.42495C-0.0503392 6.77948 0.252011 8.28793 0.886397 9.80738V9.80958C1.14587 10.3769 1.46361 11.0311 1.80114 11.6303V11.627C2.52569 12.854 3.44483 14.0348 4.5124 15.1024C5.50741 16.0974 6.60027 16.9626 7.73821 17.663C7.83166 17.7202 7.81077 17.862 7.70412 17.8884C6.92791 18.083 6.17918 18.1698 5.48762 18.1402C4.89501 18.116 4.34968 18.0049 3.86702 17.8147C3.38436 17.6245 2.96327 17.3507 2.61474 17.0011C2.26621 16.6526 1.99245 16.2315 1.80114 15.7488C1.61094 15.2662 1.49989 14.7209 1.47571 14.1282C1.46251 13.805 1.47351 13.4697 1.50979 13.1255V13.1068L1.51529 13.0376L1.47131 12.9683C1.15686 12.4978 0.847916 11.9469 0.566456 11.3994L0.422427 11.1157L0.337769 11.4247C0.0848939 12.3834 -0.0283501 13.319 0.00793198 14.1887C0.0738993 15.7466 0.615931 17.0781 1.57576 18.0379C2.53558 18.9977 3.86702 19.5398 5.42495 19.6057C5.5327 19.6101 5.64264 19.6134 5.75149 19.6134C7.02026 19.6134 8.40888 19.31 9.80628 18.7273C11.2037 19.3089 12.5934 19.6134 13.8611 19.6134C13.9699 19.6134 14.0799 19.6112 14.1876 19.6057C15.7455 19.5398 17.077 18.9977 18.0368 18.0379C18.7658 17.309 19.2495 16.3821 19.4738 15.2838C19.6816 14.2624 19.6563 13.1321 19.3979 11.926C19.3221 11.5709 19.1451 11.2576 18.8845 11.0179V11.0146C18.6129 10.765 18.2677 10.6078 17.895 10.566C17.2309 10.4923 16.5899 10.8299 16.2271 11.3906C15.618 12.3306 14.8902 13.2289 14.0612 14.059C13.1497 14.9704 12.1503 15.7631 11.1146 16.4019L10.9046 16.5295L11.1355 16.6218C11.6083 16.7988 12.1371 16.9538 12.6858 17.0407L12.7869 17.0583L12.8683 16.9967C13.6478 16.4371 14.3987 15.7994 15.0991 15.098C16.0138 14.1832 16.8186 13.1904 17.4882 12.1459C17.4882 12.1459 17.5322 12.08 17.6025 11.9854C17.6806 11.8799 17.8444 11.9007 17.895 12.0217C17.9214 12.0855 17.9412 12.1536 17.961 12.2317C18.393 14.2514 18.0522 15.9445 16.9978 16.9978C16.6493 17.3464 16.2282 17.6201 15.7455 17.8114C15.2629 18.0016 14.7176 18.1127 14.1249 18.1369C13.3883 18.1687 12.5868 18.0676 11.7567 17.8455C10.8387 17.6091 10.0295 17.243 9.47205 16.9516C8.09003 16.2447 6.7454 15.2552 5.55029 14.0601C4.25953 12.7693 3.20735 11.3037 2.4938 9.80408C3.20845 8.30443 4.25953 6.83885 5.55029 5.54809C6.7322 4.36617 8.06145 3.38436 9.42917 2.67851C9.99319 2.38166 10.8288 1.99905 11.782 1.75607C12.6033 1.53728 13.3971 1.44052 14.126 1.47131C14.7187 1.4955 15.264 1.60654 15.7466 1.79675C16.2293 1.98695 16.6504 2.26072 16.9989 2.61034C18.0522 3.66362 18.3952 5.35678 17.962 7.37648C17.9434 7.45455 17.9225 7.52161 17.8961 7.58538ZM7.73821 1.94627C6.60027 2.64663 5.50631 3.513 4.5102 4.508C3.5152 5.50301 2.64883 6.59697 1.94847 7.73601C1.8913 7.82946 1.75057 7.80747 1.72418 7.70192H1.72528C1.52958 6.92351 1.44382 6.17478 1.47351 5.48212C1.49769 4.88952 1.60874 4.34419 1.79895 3.86152C1.98915 3.37886 2.26292 2.95777 2.61254 2.60924C2.96107 2.26072 3.38216 1.98695 3.86482 1.79565C4.34749 1.60544 4.89282 1.4944 5.48542 1.47021C5.57338 1.46691 5.66353 1.46361 5.75259 1.46361C6.36938 1.46361 7.02576 1.55047 7.70412 1.72198C7.81077 1.74947 7.83276 1.8891 7.73821 1.94627Z" fill="#25252A"/>
          </svg>
        </div>

        {/* Center: Tab Toggle */}
        <div style={{
          backgroundColor: '#F1F3F5',
          borderRadius: 8,
          padding: 4,
          display: 'flex',
          gap: 0,
        }}>
          <button
            onClick={() => setActiveTab('builder')}
            style={{
              padding: '8px 10px',
              fontSize: 12,
              fontWeight: 500,
              fontFamily: 'Inter, system-ui, sans-serif',
              color: activeTab === 'builder' ? '#25252A' : '#5D666F',
              backgroundColor: activeTab === 'builder' ? '#FFFFFF' : 'transparent',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            Builder
          </button>
          <button
            onClick={() => setActiveTab('library')}
            style={{
              padding: '8px 10px',
              fontSize: 12,
              fontWeight: 500,
              fontFamily: 'Inter, system-ui, sans-serif',
              color: activeTab === 'library' ? '#25252A' : '#5D666F',
              backgroundColor: activeTab === 'library' ? '#FFFFFF' : 'transparent',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            Components
          </button>
        </div>

        {/* Right: Theme Controls - Only show on library page */}
        {activeTab === 'library' && (
          <div style={{
            position: 'absolute',
            right: 40,
            display: 'flex',
            gap: 18,
            alignItems: 'center',
          }}>
            {/* Brand Color */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-start' }}>
              <div style={{
                fontSize: 12,
                fontWeight: 550,
                color: '#5D666F',
                paddingLeft: 2,
              }}>
                Brand Color
              </div>
              <div style={{
                backgroundColor: '#FFFFFF',
                border: '0.667px solid #DEE5EB',
                borderRadius: 5,
                padding: '1px 9px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                height: 30,
              }}>
                <input
                  type="color"
                  value={config.brandColor}
                  onChange={(e) => setConfig({ ...config, brandColor: e.target.value })}
                  style={{
                    width: 16,
                    height: 16,
                    border: '0.5px solid #DEE5EB',
                    borderRadius: 2,
                    cursor: 'pointer',
                    padding: 0,
                    WebkitAppearance: 'none',
                    appearance: 'none',
                    backgroundColor: 'transparent',
                  }}
                />
                <div style={{
                  fontSize: 9,
                  color: '#5D666F',
                  fontFamily: 'Inter, system-ui, sans-serif',
                }}>
                  {config.brandColor.toUpperCase()}
                </div>
              </div>
            </div>

            {/* Theme */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-start' }}>
              <div style={{
                fontSize: 12,
                fontWeight: 550,
                color: '#5D666F',
                paddingLeft: 2,
              }}>
                Theme
              </div>
              <select
                value={config.theme}
                onChange={(e) => setConfig({ ...config, theme: e.target.value as any })}
                style={{
                  height: 30,
                  padding: '0 12px',
                  fontSize: 12,
                  fontWeight: 425,
                  fontFamily: 'Inter, system-ui, sans-serif',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #DEE5EB',
                  borderRadius: config.roundness === 'circle' ? 24 : config.roundness === 'oval' ? 16 : config.roundness === 'rectangle' ? 12 : 4,
                  cursor: 'pointer',
                  appearance: 'none',
                  color: '#25252A',
                  lineHeight: '1.55',
                  paddingRight: 32,
                  backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'12\' height=\'12\' viewBox=\'0 0 12 12\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M3 4.5L6 7.5L9 4.5\' stroke=\'%2325252A\' stroke-width=\'1.5\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 8px center',
                }}
              >
                <option value="vibrant">Vibrant</option>
                <option value="minimalist">Minimalist</option>
                <option value="glass">Glass</option>
              </select>
            </div>

            {/* UI Roundness */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-start' }}>
              <div style={{
                fontSize: 12,
                fontWeight: 550,
                color: '#5D666F',
                paddingLeft: 2,
              }}>
                UI Roundness
              </div>
              <select
                value={config.roundness}
                onChange={(e) => setConfig({ ...config, roundness: e.target.value as any })}
                style={{
                  height: 30,
                  padding: '0 12px',
                  fontSize: 12,
                  fontWeight: 425,
                  fontFamily: 'Inter, system-ui, sans-serif',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #DEE5EB',
                  borderRadius: config.roundness === 'circle' ? 24 : config.roundness === 'oval' ? 16 : config.roundness === 'rectangle' ? 12 : 4,
                  cursor: 'pointer',
                  appearance: 'none',
                  color: '#25252A',
                  lineHeight: '1.55',
                  paddingRight: 32,
                  backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'12\' height=\'12\' viewBox=\'0 0 12 12\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M3 4.5L6 7.5L9 4.5\' stroke=\'%2325252A\' stroke-width=\'1.5\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 8px center',
                }}
              >
                <option value="circle">Circle</option>
                <option value="oval">Oval</option>
                <option value="rectangle">Rectangle</option>
                <option value="square">Square</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      {activeTab === 'builder' && <ComponentBuilder />}
      {activeTab === 'library' && <ComponentLibrary config={config} />}
    </MantineProvider>
  );
}

export default App;
