import React, { useState } from 'react';
import {
  Container,
  Grid,
  Paper,
  Title,
  TextInput,
  Textarea,
  Select,
  Button as MantineButton,
  Group as MantineGroup,
  Stack as MantineStack,
  ColorInput,
  SegmentedControl,
  Loader,
  Code,
  ScrollArea,
  Tabs,
} from '@mantine/core';
import { WidgetConfig } from '../types';
import { WidgetThemeProvider } from '../theme/ThemeProvider';

const THEME_OPTIONS = [
  { value: 'vibrant', label: 'Vibrant' },
  { value: 'minimalist', label: 'Minimalist' },
  { value: 'glass', label: 'Glass' },
];

const ROUNDNESS_OPTIONS = [
  { value: 'circle', label: 'Circle' },
  { value: 'oval', label: 'Oval' },
  { value: 'rectangle', label: 'Rectangle' },
  { value: 'square', label: 'Square' },
];

const FONT_SIZE_OPTIONS = [
  { value: 'sm', label: 'Small' },
  { value: 'md', label: 'Medium' },
  { value: 'lg', label: 'Large' },
];

const MODEL_OPTIONS = [
  { value: 'claude', label: 'Claude' },
  { value: 'codex', label: 'Codex (GPT-4)' },
];

export const WidgetBuilder: React.FC = () => {
  const [config, setConfig] = useState<WidgetConfig>({
    theme: 'vibrant',
    brandColor: '#3578E5',
    roundness: 'oval',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 'md',
  });

  const [model, setModel] = useState<'claude' | 'codex'>('claude');
  const [prompt, setPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setIsGenerating(true);
    setError('');

    try {
      const response = await fetch('http://localhost:3001/api/generate-widget', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          config,
          model,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate widget');
      }

      const data = await response.json();
      setGeneratedCode(data.code);
    } catch (err: any) {
      setError(err.message || 'Failed to generate widget');
    } finally {
      setIsGenerating(false);
    }
  };

  const DynamicWidget = generatedCode ? (() => {
    try {
      // Create a module scope for the generated code
      const moduleScope: any = {};

      // Import primitives into scope
      const primitivesModule = require('../primitives');
      Object.assign(moduleScope, primitivesModule);

      // Transform the code to use moduleScope
      const transformedCode = generatedCode
        .replace(/import\s+{([^}]+)}\s+from\s+['"]\.\/primitives['"];?/g, '')
        .replace(/export\s+default\s+function\s+(\w+)/g, 'return function $1');

      // eslint-disable-next-line no-new-func
      const componentFactory = new Function(
        ...Object.keys(moduleScope),
        transformedCode
      );

      return componentFactory(...Object.values(moduleScope));
    } catch (err) {
      console.error('Error rendering widget:', err);
      return () => (
        <div style={{ padding: 20, color: 'red' }}>
          Error rendering widget. Check console for details.
        </div>
      );
    }
  })() : null;

  return (
    <Container size="xl" py="xl">
      <Title order={1} mb="xl">
        Chat Widget Builder
      </Title>

      <Grid gutter="lg">
        {/* Configuration Panel */}
        <Grid.Col span={4}>
          <Paper shadow="sm" p="lg" withBorder>
            <MantineStack gap="md">
              <Title order={3}>Configuration</Title>

              <Select
                label="Theme"
                value={config.theme}
                onChange={(value) =>
                  setConfig({ ...config, theme: value as any })
                }
                data={THEME_OPTIONS}
              />

              <ColorInput
                label="Brand Color"
                value={config.brandColor}
                onChange={(value) => setConfig({ ...config, brandColor: value })}
                format="hex"
              />

              <Select
                label="Roundness"
                value={config.roundness}
                onChange={(value) =>
                  setConfig({ ...config, roundness: value as any })
                }
                data={ROUNDNESS_OPTIONS}
              />

              <TextInput
                label="Font Family"
                value={config.fontFamily}
                onChange={(e) =>
                  setConfig({ ...config, fontFamily: e.currentTarget.value })
                }
              />

              <Select
                label="Font Size"
                value={config.fontSize}
                onChange={(value) =>
                  setConfig({ ...config, fontSize: value as any })
                }
                data={FONT_SIZE_OPTIONS}
              />

              <SegmentedControl
                fullWidth
                value={model}
                onChange={(value) => setModel(value as any)}
                data={MODEL_OPTIONS}
              />
            </MantineStack>
          </Paper>
        </Grid.Col>

        {/* Prompt & Preview Panel */}
        <Grid.Col span={8}>
          <MantineStack gap="lg">
            {/* Prompt Input */}
            <Paper shadow="sm" p="lg" withBorder>
              <MantineStack gap="md">
                <Title order={3}>Prompt</Title>
                <Textarea
                  placeholder="Describe the widget you want to create, e.g., 'Create a flight selector with departure time, airline name, and price'"
                  value={prompt}
                  onChange={(e) => setPrompt(e.currentTarget.value)}
                  minRows={4}
                  autosize
                />
                <MantineGroup justify="flex-end">
                  <MantineButton
                    onClick={handleGenerate}
                    loading={isGenerating}
                    disabled={!prompt.trim()}
                  >
                    Generate Widget
                  </MantineButton>
                </MantineGroup>
                {error && (
                  <div style={{ color: 'red', fontSize: 14 }}>{error}</div>
                )}
              </MantineStack>
            </Paper>

            {/* Code & Preview */}
            {generatedCode && (
              <Paper shadow="sm" p="lg" withBorder>
                <Tabs defaultValue="preview">
                  <Tabs.List>
                    <Tabs.Tab value="preview">Preview</Tabs.Tab>
                    <Tabs.Tab value="code">Code</Tabs.Tab>
                  </Tabs.List>

                  <Tabs.Panel value="preview" pt="md">
                    <WidgetThemeProvider config={config}>
                      <div style={{ padding: 20 }}>
                        {DynamicWidget && <DynamicWidget />}
                      </div>
                    </WidgetThemeProvider>
                  </Tabs.Panel>

                  <Tabs.Panel value="code" pt="md">
                    <ScrollArea h={400}>
                      <Code block>{generatedCode}</Code>
                    </ScrollArea>
                  </Tabs.Panel>
                </Tabs>
              </Paper>
            )}

            {isGenerating && (
              <Paper shadow="sm" p="lg" withBorder>
                <MantineGroup justify="center">
                  <Loader />
                  <div>Generating widget with {model === 'claude' ? 'Claude' : 'GPT-4'}...</div>
                </MantineGroup>
              </Paper>
            )}
          </MantineStack>
        </Grid.Col>
      </Grid>
    </Container>
  );
};
