# Component Builder

A lo-fi prototype for building custom chat components using AI-generated code with a predefined primitive library.

## Overview

This prototype enables customers to prompt Claude or GPT-4 (Codex) to generate custom components using a primitive library that inherits chat widget styling (themes, roundness, brand colors, WCAG compliance).

## Architecture

### Phase 1: Primitives + Theme System
- **Primitives**: Card, Stack, Group, Text, Button, Badge, SelectableListItem
- **Theme System**: Three themes (Vibrant, Minimalist, Glass) with automatic brand color integration
- **WCAG Compliance**: Built-in color contrast adjustments (≥4.5:1 for text, ≥3:1 for interactive surfaces)
- **Roundness**: Four levels (Circle, Oval, Rectangle, Square)

### Phase 2: Agent Backend
- Express server with `/api/generate-component` endpoint
- Integrates with Claude (Anthropic API) and GPT-4 (OpenAI API)
- Loads primitive library documentation as system context
- Returns generated React JSX code

### Phase 3: Preview Frontend
- Theme configuration UI (theme, brand color, roundness, fonts)
- Model selection (Claude vs GPT-4)
- Prompt input for describing desired widget
- Live preview with generated code view
- Uses WidgetThemeProvider to render with selected theme

## Getting Started

### Prerequisites
- Node.js 18+
- Anthropic API key (for Claude)
- OpenAI API key (for GPT-4/Codex)

### Backend Setup

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Add your API keys to `.env`:
```
ANTHROPIC_API_KEY=your_anthropic_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
```

4. Start the backend server:
```bash
npm run dev
```

Backend runs on `http://localhost:3001`

### Frontend Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start the dev server:
```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

## Usage

1. **Configure Theme**: Select theme (Vibrant/Minimalist/Glass), brand color, roundness, and font settings
2. **Select Model**: Choose between Claude or GPT-4
3. **Enter Prompt**: Describe the component you want (e.g., "Create a flight selector with departure time, airline name, and price")
4. **Generate**: Click "Generate Component"
5. **Preview**: View the live rendered widget or inspect the generated code

## Primitive Library

All primitives automatically inherit theme configuration:

- **Card**: Container with optional selectable states
- **Stack**: Vertical layout with consistent spacing
- **Group**: Horizontal layout with consistent spacing
- **Text**: Text with semantic variants (heading, body, caption, label)
- **Button**: Brand-colored primary button with variants
- **Badge**: Labels and status indicators
- **SelectableListItem**: Rich list items with leading/trailing content

See `frontend/src/primitives/library.json` for full API documentation.

## Theme System

### Themes
- **Vibrant**: High brand visibility, stronger shadows, brand color in header+bubbles
- **Minimalist**: Light brand usage, subtle shadows, brand color in bubbles only
- **Glass**: Modern frosted look, no shadows, minimal brand color

### Roundness
- **Circle**: 24px border radius
- **Oval**: 16px container, 12px button/input (default)
- **Rectangle**: 8px container, 6px button/input
- **Square**: 0px (no rounding)

### WCAG Compliance
- Text/icons: ≥4.5:1 contrast vs background
- Interactive surfaces: ≥3:1 contrast vs surface
- Brand color auto-darkens up to 40% to meet contrast requirements
- Falls back to #3578E5 blue if brand color can't meet requirements

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Mantine UI
- **Backend**: Express, TypeScript, Anthropic SDK, OpenAI SDK
- **Primitives**: Custom components wrapping Mantine with theme integration
- **Styling**: Inline styles with theme-aware values

## File Structure

```
chat-widget-builder/
├── backend/
│   ├── src/
│   │   ├── server.ts              # Express server
│   │   └── generate-component.ts     # AI generation logic
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── primitives/            # Primitive components
│   │   │   ├── library.json       # AI agent documentation
│   │   │   ├── Card.tsx
│   │   │   ├── Stack.tsx
│   │   │   ├── Group.tsx
│   │   │   ├── Text.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── SelectableListItem.tsx
│   │   ├── theme/
│   │   │   └── ThemeProvider.tsx  # Widget theme system
│   │   ├── utils/
│   │   │   └── colors.ts          # WCAG color utilities
│   │   ├── components/
│   │   │   └── ComponentBuilder.tsx  # Main UI
│   │   ├── types.ts
│   │   └── App.tsx
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## Example Prompts

- "Create a flight selector with airline logo, flight number, departure/arrival cities, and on-time status badge"
- "Build a product card with image, title, description, price, and add to cart button"
- "Make a settings panel with toggle switches for notifications, dark mode, and sound"
- "Create a multi-step booking form with progress indicator"

## Limitations

- Dynamic code execution uses `new Function()` - not suitable for production without sandboxing
- No persistent storage - generated components reset on refresh
- Primitive library is finite - AI cannot create custom components outside the library
- API keys required for both Claude and GPT-4 access
