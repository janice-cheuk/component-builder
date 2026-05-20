import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

interface WidgetConfig {
  theme: 'vibrant' | 'minimalist' | 'glass';
  brandColor: string;
  roundness: 'circle' | 'oval' | 'rectangle' | 'square';
  fontFamily: string;
  fontSize: 'sm' | 'md' | 'lg';
}

interface GenerateWidgetRequest {
  prompt: string;
  config: WidgetConfig;
  model: 'claude' | 'codex';
}

interface GenerateWidgetResponse {
  code: string;
  model: string;
}

// Load primitive library documentation
const primitiveLibraryPath = join(__dirname, '../../frontend/src/primitives/library.json');
const primitiveLibrary = JSON.parse(readFileSync(primitiveLibraryPath, 'utf-8'));

const SYSTEM_PROMPT = `You are a widget code generator for Cresta's chat widget builder. Your task is to generate React components using a predefined primitive library.

## Available Primitives

${JSON.stringify(primitiveLibrary, null, 2)}

## Theme Configuration

The user has selected the following theme configuration:
- Theme: {{THEME}} (vibrant = high brand visibility, minimalist = light brand usage, glass = modern frosted)
- Brand Color: {{BRAND_COLOR}}
- Roundness: {{ROUNDNESS}} (circle/oval/rectangle/square)
- Font Family: {{FONT_FAMILY}}
- Font Size: {{FONT_SIZE}}

All primitives automatically inherit these theme settings via the WidgetThemeProvider context.

## Important Rules

1. **Only use primitives from the library above**. Do not import or use any other components.
2. **All primitives are imported from './primitives'**: \`import { Card, Stack, Button, ... } from './primitives';\`
3. **Theme is automatic** - primitives inherit theme via context. Do not manually apply theme styles.
4. **WCAG compliance is built-in** - brand colors auto-adjust for contrast. Trust the system.
5. **Component structure**:
   - Export a single default function component
   - Use TypeScript
   - Keep it simple and focused on the user's request
   - Use realistic placeholder data if needed

6. **Code format**:
   - Return ONLY the component code
   - Do NOT include markdown code fences
   - Do NOT include explanations or comments outside the code
   - Start directly with imports

## Example Output

\`\`\`typescript
import { Card, Stack, Group, Text, Button, Badge } from './primitives';

export default function FlightSelector() {
  return (
    <Stack gap="md">
      <Text variant="heading" size="lg">Select Your Flight</Text>
      <Card selectable selected padding="lg">
        <Stack gap="sm">
          <Group justify="space-between">
            <Text variant="heading">UA 1234</Text>
            <Badge color="success">On time</Badge>
          </Group>
          <Text variant="body">San Francisco (SFO) → New York (JFK)</Text>
          <Text variant="caption">Departs 9:00 AM • Arrives 5:30 PM</Text>
        </Stack>
      </Card>
    </Stack>
  );
}
\`\`\`

Generate clean, production-ready widget code based on the user's request.`;

async function generateWithClaude(prompt: string, config: WidgetConfig): Promise<string> {
  const baseURL = process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com';

  console.log('Using Anthropic base URL:', baseURL);
  console.log('Using API key:', process.env.ANTHROPIC_API_KEY?.substring(0, 20) + '...');

  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
    baseURL: baseURL,
  });

  const systemPrompt = SYSTEM_PROMPT
    .replace('{{THEME}}', config.theme)
    .replace('{{BRAND_COLOR}}', config.brandColor)
    .replace('{{ROUNDNESS}}', config.roundness)
    .replace('{{FONT_FAMILY}}', config.fontFamily)
    .replace('{{FONT_SIZE}}', config.fontSize);

  console.log('Requesting model: claude-opus-4-7');

  const message = await anthropic.messages.create({
    model: 'claude-opus-4-7',
    max_tokens: 4096,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== 'text') {
    throw new Error('Unexpected response type from Claude');
  }

  return content.text;
}

async function generateWithCodex(prompt: string, config: WidgetConfig): Promise<string> {
  // OpenAI uses /proxy/openai/v1 path on Cresta dev proxy
  const baseURL = process.env.OPENAI_BASE_URL ||
    (process.env.ANTHROPIC_BASE_URL ?
      process.env.ANTHROPIC_BASE_URL.replace('/proxy', '/proxy/openai/v1') :
      'https://api.openai.com/v1');
  const apiKey = process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY;

  console.log('Using OpenAI base URL:', baseURL);
  console.log('Using API key:', apiKey?.substring(0, 20) + '...');

  const openai = new OpenAI({
    apiKey: apiKey,
    baseURL: baseURL,
  });

  const systemPrompt = SYSTEM_PROMPT
    .replace('{{THEME}}', config.theme)
    .replace('{{BRAND_COLOR}}', config.brandColor)
    .replace('{{ROUNDNESS}}', config.roundness)
    .replace('{{FONT_FAMILY}}', config.fontFamily)
    .replace('{{FONT_SIZE}}', config.fontSize);

  console.log('Requesting model: gpt-5.3-codex');

  const response = await openai.chat.completions.create({
    model: 'gpt-5.3-codex',
    messages: [
      {
        role: 'system',
        content: systemPrompt,
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 4096,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error('No response from OpenAI');
  }

  return content;
}

export async function generateWidget(
  request: GenerateWidgetRequest
): Promise<GenerateWidgetResponse> {
  const { prompt, config, model } = request;

  let code: string;

  if (model === 'claude') {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error('ANTHROPIC_API_KEY not configured');
    }
    code = await generateWithClaude(prompt, config);
  } else {
    if (!process.env.OPENAI_API_KEY && !process.env.ANTHROPIC_API_KEY) {
      throw new Error('OPENAI_API_KEY or ANTHROPIC_API_KEY not configured');
    }
    code = await generateWithCodex(prompt, config);
  }

  // Clean up code fences if the model added them
  code = code.replace(/^```(?:typescript|tsx|jsx)?\n/, '').replace(/\n```$/, '');

  return {
    code: code.trim(),
    model,
  };
}
