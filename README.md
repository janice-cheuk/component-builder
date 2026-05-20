# Chat Widget Builder

A ChatKit-style component builder that generates custom UI components using AI (Claude or GPT-4) with a declarative primitive library. Components automatically inherit chat widget styling (themes, roundness, brand colors, WCAG compliance).

## Overview

This tool enables designers and developers to prompt AI to generate custom chat widget components using a comprehensive primitive library. All components automatically inherit the selected theme configuration and meet WCAG AA accessibility standards.

**Key Features:**
- 18 comprehensive UI primitives (buttons, inputs, cards, grids, carousels, etc.)
- 3 visual themes (Vibrant, Minimalist, Glass)
- 4 roundness levels (Circle, Oval, Rectangle, Square)
- Automatic WCAG AA color contrast compliance
- Live preview with theme inheritance
- AI-powered component generation (Claude Opus 4.7 or GPT-4)

## Architecture

### Frontend (React + TypeScript + Vite)
- **Component Builder**: Prompt-based AI generation UI with live preview
- **Component Library**: Visual catalog of all primitives with examples
- **Theme System**: Centralized WidgetThemeProvider for consistent styling
- **Primitives**: 18 theme-aware components wrapping Mantine UI

### Backend (Express + TypeScript)
- **API Endpoint**: `/api/generate-widget` accepts prompt, config, and model
- **AI Integration**: Anthropic API (Claude) or OpenAI API (GPT-4)
- **Context Loading**: Injects primitive library documentation as system context
- **Code Generation**: Returns React JSX code using primitives

## Getting Started

### Prerequisites
- Node.js 18+
- Anthropic API key (for Claude)
- OpenAI API key (for GPT-4)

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
ANTHROPIC_BASE_URL=https://api.anthropic.com  # Optional: use proxy URL if needed
PORT=3003
```

4. Start the backend server:
```bash
npm run dev
```

Backend runs on `http://localhost:3003`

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

### Builder Tab
1. **Enter Prompt**: Describe the component you want to build (e.g., "Create a flight selector with airline name, departure time, arrival time, price, and on-time status badge")
2. **Configure Theme**: Select theme (Vibrant/Minimalist/Glass), brand color, roundness, fonts
3. **Click "Build Component"**: AI generates React code using primitives
4. **Preview**: View live rendered component with your theme settings

### Components Tab
- Browse all 18 primitives with live examples
- Filter by light and light/contrast themes
- Adjust brand color, theme, and UI roundness to see real-time updates
- View code examples for each primitive

## Complete Primitive Library

All primitives automatically inherit theme configuration from `WidgetThemeProvider`.

### Layout Components

#### Card
**Description**: Container component with optional selectable states and Card.Section support. Automatically inherits roundness from theme.

**Props:**
- `children` (ReactNode, required): Content to display inside the card
- `selectable` (boolean): Enables hover and selected states
- `selected` (boolean): Shows selected state with brand-colored border
- `onClick` (() => void): Click handler when selectable
- `padding` ('xs' | 'sm' | 'md' | 'lg' | 'xl', default: 'md'): Internal padding
- `shadow` ('xs' | 'sm' | 'md' | 'lg' | 'xl', default: 'sm'): Card shadow size
- `withBorder` (boolean): Adds border around card
- `component` (any): Polymorphic prop (e.g., 'a' for links)

**WCAG**: Selected border meets ≥3:1 contrast vs surface. Text inside must meet ≥4.5:1 vs card background.

**Example:**
```jsx
<Card selectable selected onClick={() => console.log('selected')}>
  <Stack gap="sm">
    <Text variant="heading">Economy Class</Text>
    <Text variant="body">1 carry-on bag included</Text>
    <Badge variant="light">Popular</Badge>
    <Text variant="heading" size="lg">$299</Text>
  </Stack>
</Card>
```

#### Stack
**Description**: Vertical flex container with consistent spacing. For horizontal layouts, use Group.

**Props:**
- `children` (ReactNode, required): Items to stack vertically
- `gap` ('xs' | 'sm' | 'md' | 'lg' | 'xl' | string | number, default: 'md'): Spacing between items (xs=4px, sm=8px, md=12px, lg=16px, xl=24px)
- `align` ('flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline', default: 'stretch'): Horizontal alignment
- `justify` ('flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly'): Vertical distribution

**Example:**
```jsx
<Stack gap="md">
  <Text variant="heading">Title</Text>
  <Text variant="body">Description</Text>
  <Button variant="primary">Action</Button>
</Stack>
```

#### Group
**Description**: Horizontal flex container with consistent spacing. For vertical layouts, use Stack.

**Props:**
- `children` (ReactNode, required): Items to arrange horizontally
- `gap` ('xs' | 'sm' | 'md' | 'lg' | 'xl' | string | number, default: 'md'): Spacing between items
- `justify` ('flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly', default: 'flex-start'): Horizontal distribution
- `align` ('flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline', default: 'center'): Vertical alignment

**Example:**
```jsx
<Group gap="md" justify="space-between">
  <Text variant="heading">Item</Text>
  <Badge variant="light">New</Badge>
</Group>
```

### Typography

#### Text
**Description**: Text component with semantic variants. Automatically inherits font family from theme.

**Props:**
- `children` (ReactNode, required): Text content
- `variant` ('heading' | 'body' | 'caption' | 'label', default: 'body'): Semantic text style
- `size` ('sm' | 'md' | 'lg'): Size override
- `weight` ('normal' | 'medium' | 'bold'): Font weight override
- `color` (string): Text color (hex or CSS color)

**Example:**
```jsx
<Text variant="heading" size="lg">Large Heading</Text>
<Text variant="body">Regular body text with normal weight.</Text>
<Text variant="caption">Small muted caption text</Text>
```

### Buttons

#### Button
**Description**: Button component with 4 variants, 3 sizes, icon support, and focus ring for accessibility. Automatically inherits roundness.

**Props:**
- `children` (ReactNode, required): Button label text
- `variant` ('primary' | 'secondary' | 'text' | 'ai', default: 'primary'): Button style variant
- `size` ('sm' | 'md' | 'lg', default: 'md'): Button size (avoid lg in most cases)
- `onClick` (() => void): Click handler
- `disabled` (boolean): Disabled state
- `fullWidth` (boolean): Stretch to full container width
- `compact` (boolean): Reduce padding (use when space is limited)
- `leftIcon` (ReactNode): Icon on left side (supports Tabler icons)
- `rightIcon` (ReactNode): Icon on right side (supports Tabler icons)
- `showFocusRing` (boolean): Show focus ring for keyboard accessibility demos

**WCAG**: Primary button background meets ≥3:1 contrast vs surface. Text auto-adjusts to white or black for ≥4.5:1 contrast.

**Example:**
```jsx
<Group gap="md">
  <Button variant="primary">Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="text">Text</Button>
  <Button variant="ai">AI</Button>
</Group>
```

#### IconButton
**Description**: Icon-only button with 4 variants, 3 sizes, and compact mode. Automatically inherits roundness.

**Props:**
- `children` (ReactNode, required): Icon content (use Tabler icons)
- `variant` ('primary' | 'secondary' | 'plain' | 'subtle', default: 'primary'): Icon button style
- `size` ('sm' | 'md' | 'lg', default: 'md'): Icon button size
- `onClick` (() => void): Click handler
- `disabled` (boolean): Disabled state
- `compact` (boolean): Reduce padding
- `aria-label` (string): Accessible label for screen readers (required for icon-only buttons)

**WCAG**: Primary background meets ≥3:1 contrast vs surface. Icon color auto-adjusts for ≥4.5:1 contrast. Must include aria-label.

**Example:**
```jsx
<Group gap="md">
  <IconButton variant="primary" aria-label="Menu"><IconDotsVertical size={16} /></IconButton>
  <IconButton variant="secondary" aria-label="Menu"><IconDotsVertical size={16} /></IconButton>
</Group>
```

### Form Inputs

#### Input
**Description**: Text input for single-line and multi-line data entry. Supports states, icons, labels, and error messaging. Automatically inherits roundness.

**Props:**
- `value` (string): Input value
- `onChange` ((value: string) => void): Called when value changes
- `placeholder` (string): Placeholder text when empty
- `label` (string): Input title above field (12px Bold)
- `description` (string): Description text under label (12px Regular)
- `subtext` (string): Help or error text below input (12px, red when error)
- `leftIcon` (ReactNode): Icon on left side (16px)
- `rightIcon` (ReactNode): Icon on right side (16px)
- `size` ('sm' | 'md', default: 'md'): Input size (sm=30px, md=36px height)
- `state` ('base' | 'focused' | 'error' | 'disabled'): Manual state control
- `multiline` (boolean): Enable multi-line text area mode
- `disabled` (boolean): Disable input
- `error` (boolean): Show error state with pink border

**WCAG**: Input borders meet ≥3:1 contrast. Focused state uses brand color. Error state uses high-contrast pink. Labels meet ≥4.5:1 contrast.

**Example:**
```jsx
<Input
  label="Input title"
  description="Title description text for the input"
  placeholder="Enter text"
  leftIcon={<IconPlus size={16} />}
/>
```

#### MultiSelectInput
**Description**: Multi-select input with dismissible tag chips. Allows multiple item selection from a menu.

**Props:**
- `selectedItems` (string[]): Array of selected item labels displayed as tags
- `onRemoveItem` ((item: string) => void): Called when a tag is clicked to remove
- `placeholder` (string): Placeholder when no items selected
- `label`, `description`, `subtext`, `rightIcon`, `size`, `state`, `disabled`, `error`: Same as Input
- `showCount` (boolean): Show +N more badge when maxVisibleItems exceeded
- `maxVisibleItems` (number): Max tags to display before count badge
- `showMenu` (boolean): Controls dropdown menu visibility
- `menuItems` (MenuItem[]): Array of menu items (MenuItem: { label, value, selected? })
- `onToggleMenu` (() => void): Called when input clicked to toggle menu
- `onSelectMenuItem` ((item: MenuItem) => void): Called when menu item clicked

**WCAG**: Uses Badge component with section variant meeting WCAG AA contrast. Menu items have sufficient hover contrast.

**Example:**
```jsx
<MultiSelectInput
  selectedItems={['Item 1', 'Item 2']}
  onRemoveItem={(item) => console.log('Remove:', item)}
  rightIcon={<IconChevronDown size={16} />}
  maxVisibleItems={2}
  showCount
/>
```

#### Menu
**Description**: Dropdown menu typically used with MultiSelectInput. Shows selectable items with hover and selected states.

**Props:**
- `items` (MenuItem[], required): Array of menu items (MenuItem: { label, value, selected? })
- `onSelectItem` ((item: MenuItem) => void): Called when item clicked

**WCAG**: Menu items have distinct hover (#f8f9fa) and selected (#f1f5ff) states with ≥3:1 contrast. Selected items show checkmark icon.

#### Checkbox
**Description**: Allow users to select multiple items. Supports checked, unchecked, indeterminate states. 18px fixed size with 4px border radius.

**Props:**
- `checked` (boolean): Whether checkbox is checked
- `indeterminate` (boolean): Shows dash icon (takes precedence over checked for visual)
- `disabled` (boolean): Disables interaction and applies disabled styling
- `label` (string): Optional label text (12px, weight 550)
- `onChange` ((checked: boolean) => void): Callback when state changes

**WCAG**: Checked state uses brand color meeting ≥3:1 contrast vs background. Label text (#25252a) meets ≥4.5:1 contrast. Keyboard accessible.

**Example:**
```jsx
<Stack gap="sm">
  <Checkbox label="Checkbox label" />
  <Checkbox label="Checkbox label" checked />
  <Checkbox label="Checkbox label" indeterminate />
</Stack>
```

#### RadioButton
**Description**: Allow users to select a single item from a group. 18px fixed size, fully circular.

**Props:**
- `selected` (boolean): Whether radio button is selected
- `disabled` (boolean): Disables interaction
- `label` (string): Optional label text (12px, weight 550)
- `onChange` ((selected: boolean) => void): Callback when state changes
- `name` (string): Name attribute for grouping radio buttons
- `value` (string): Value attribute

**WCAG**: Selected state uses brand color as 5px border meeting ≥3:1 contrast. Label text meets ≥4.5:1 contrast. Keyboard accessible.

**Example:**
```jsx
<Stack gap="sm">
  <RadioButton label="Include managers" name="managers" value="yes" />
  <RadioButton label="Do not include managers" name="managers" value="no" />
</Stack>
```

#### Slider
**Description**: Select a value in a range. Supports single value or range selection with two thumbs. 8px track height with optional marks and tooltips.

**Props:**
- `value` (number): Controlled value for single slider
- `defaultValue` (number, default: 0): Default uncontrolled value
- `min` (number, default: 0): Minimum value
- `max` (number, default: 100): Maximum value
- `step` (number, default: 1): Step increment
- `disabled` (boolean): Disable slider
- `marks` (SliderMark[] | boolean): Show marks (true = auto at 0/25/50/75/100)
- `showTooltip` (boolean): Show tooltip with current value
- `onChange` ((value: number) => void): Callback during value changes
- `onChangeEnd` ((value: number) => void): Callback when dragging ends
- `range` (boolean): Enable range mode with two thumbs
- `rangeValue` ([number, number]): Controlled range value [start, end]
- `onRangeChange` ((value: [number, number]) => void): Callback for range changes
- `onRangeChangeEnd` ((value: [number, number]) => void): Callback when range dragging ends

**WCAG**: Track uses #dee5eb. Filled portion uses brand color meeting ≥3:1 contrast. Thumbs have 2px border and white background.

**Example:**
```jsx
<Slider
  value={50}
  onChange={(val) => console.log(val)}
  showTooltip
  marks
/>
```

#### DatePicker
**Description**: Calendar date picker with chat widget theming. Automatically inherits brand color and roundness for selected dates.

**Props:**
- `value` (Date): Selected date value
- `onChange` ((value: Date | null) => void): Callback when date selected
- `placeholder` (string, default: "Select date"): Input placeholder
- `label` (string): Input label
- `minDate` (Date): Minimum selectable date
- `maxDate` (Date): Maximum selectable date
- `excludeDate` ((date: Date) => boolean): Function to exclude specific dates

**WCAG**: Selected date meets ≥3:1 contrast with brand color background. Input focus border uses brand color at ≥3:1.

### Display Components

#### Badge
**Description**: Tags/keywords for labeling and organizing. Fixed 22px height with pill shape (fully rounded).

**Props:**
- `children` (ReactNode, required): Tag text content
- `variant` ('positive' | 'light' | 'warning' | 'negative' | 'disabled' | 'section' | 'surface', default: 'light'): Tag color variant
- `leftIcon` (ReactNode): Optional icon on left (14px, Tabler icons)
- `rightIcon` (ReactNode): Optional icon on right (14px, Tabler icons)
- `count` (number | string): Shows count as small pill on right side
- `onClick` (() => void): Optional click handler (enables hover state)

**WCAG**: All variants meet WCAG AA (≥4.5:1 for text). Positive: #099268 on #e6fcf5. Warning: #f08c00 on #fff9db. Negative: #f03e3e on #fff5f5.

**Example:**
```jsx
<Group gap="md">
  <Badge variant="positive">Positive</Badge>
  <Badge variant="light">Light</Badge>
  <Badge variant="warning">Warning</Badge>
  <Badge variant="negative" count={9}>Tag text</Badge>
</Group>
```

### Interactive Components

#### SelectableListItem
**Description**: Rich list item for selectable options with leading/trailing content. Automatically inherits roundness and brand color.

**Props:**
- `children` (ReactNode, required): Main content (text or custom elements)
- `selected` (boolean): Shows selected state with brand color background tint and border
- `onClick` (() => void): Click handler
- `leadingContent` (ReactNode): Content before main text (icon, image, avatar)
- `trailingContent` (ReactNode): Content after main text (badge, price, icon)

**WCAG**: Selected border and background tint meet ≥3:1 contrast vs surface.

**Example:**
```jsx
<SelectableListItem
  selected
  onClick={() => console.log('selected')}
  trailingContent={<Badge variant="positive">On time</Badge>}
>
  <Stack gap="xs">
    <Text variant="heading">UA 1234</Text>
    <Text variant="body">San Francisco (SFO) → New York (JFK)</Text>
    <Text variant="caption">Departs 9:00 AM</Text>
  </Stack>
</SelectableListItem>
```

#### Grid
**Description**: 2D grid layout for seat selection (airline seats, theater seating). Supports multiple cell states, aisle gaps, and automatic legend.

**Props:**
- `cells` (GridCell[], required): Array of cells with id, row, col, state, optional label
- `rows` (string[], required): Row labels (e.g., ['A', 'B', 'C'])
- `columns` (number, required): Number of columns
- `aisleAfter` (number[], default: []): Column numbers after which to add aisle gaps (e.g., [3])
- `onCellClick` ((cell: GridCell) => void): Callback when cell clicked (only for available/selected)
- `legend` (boolean, default: true): Show legend explaining cell states

**WCAG**: Selected cells meet ≥3:1 contrast with brand color. Premium cells use high-contrast yellow (#FCD34D) with dark text.

**Example:**
```jsx
<Grid
  rows={['A', 'B', 'C']}
  columns={6}
  aisleAfter={[3]}
  cells={[
    { id: 'A1', row: 'A', col: 1, state: 'available' },
    { id: 'A2', row: 'A', col: 2, state: 'occupied' },
    { id: 'A3', row: 'A', col: 3, state: 'selected' },
  ]}
  onCellClick={(cell) => console.log('Selected:', cell)}
/>
```

#### Carousel
**Description**: Image carousel with navigation arrows, dot indicators, and optional auto-play. Perfect for product images or galleries.

**Props:**
- `slides` (CarouselSlide[], required): Array of slides with image URL, caption, alt text
- `autoPlay` (boolean, default: false): Auto-advance slides
- `interval` (number, default: 3000): Auto-play interval in milliseconds
- `showDots` (boolean, default: true): Show dot indicators
- `showArrows` (boolean, default: true): Show navigation arrows
- `height` (number, default: 300): Carousel height in pixels

**WCAG**: Arrow buttons meet ≥3:1 contrast vs background. Active dot uses brand color with ≥3:1 contrast vs surface.

**Example:**
```jsx
<Carousel
  slides={[
    { id: '1', image: 'https://via.placeholder.com/600x300', caption: 'Ocean View Room' },
    { id: '2', image: 'https://via.placeholder.com/600x300', caption: 'King Bed' },
  ]}
  height={300}
  autoPlay
/>
```

#### Stepper
**Description**: Progress indicator for multi-step flows (booking, checkout, onboarding). Shows completed, active, and upcoming steps.

**Props:**
- `steps` (StepperStep[], required): Array of steps with label and optional description
- `activeStep` (number, required): Current active step index (0-based)
- `completedSteps` (number[], default: []): Array of completed step indices
- `orientation` ('horizontal' | 'vertical', default: 'horizontal'): Layout orientation

**WCAG**: Completed/active circles use brand color meeting ≥3:1 contrast. Step numbers/checkmarks meet ≥4.5:1 contrast vs circle background.

**Example:**
```jsx
<Stepper
  steps={[
    { label: 'Select Flight', description: 'Choose your departure' },
    { label: 'Choose Seats', description: 'Pick your seats' },
    { label: 'Payment', description: 'Complete purchase' },
  ]}
  activeStep={1}
  completedSteps={[0]}
/>
```

## Theme System

### Themes

#### Vibrant Theme
- **Brand Usage**: High brand visibility
- **Header**: Brand color background
- **Bubbles**: Brand color for outgoing messages
- **Shadows**: Stronger shadows for depth
- **Use Case**: High brand recognition needs

#### Minimalist Theme
- **Brand Usage**: Light brand usage
- **Header**: Light gray background
- **Bubbles**: Brand color for outgoing messages only
- **Shadows**: Subtle shadows
- **Use Case**: Soft, neutral, professional feel

#### Glass Theme
- **Brand Usage**: Minimal brand color
- **Header**: Transparent with frosted glass effect
- **Bubbles**: Minimal color usage
- **Shadows**: No shadows
- **Use Case**: Modern, universal feel

### UI Roundness

| Level | Container | Button/Input | Example |
|-------|-----------|--------------|---------|
| **Circle** | 24px | 24px | Ultra rounded, playful |
| **Oval** | 16px | 12px | Modern rounded (default) |
| **Rectangle** | 12px | 6px | Subtly rounded |
| **Square** | 4px | 4px | Flat and sharp |

All primitives automatically inherit roundness from theme configuration via `WidgetThemeProvider`.

### Brand Color

- Accepts any hex color value
- Automatically adjusts for WCAG AA compliance:
  - Text/icons: ≥4.5:1 contrast vs background
  - Interactive surfaces: ≥3:1 contrast vs surface
  - Auto-darkens up to 40% to meet requirements
  - Falls back to #3578E5 if brand color can't meet requirements

### Typography

- **Font Family**: Inter (default), Roboto, Arial
- **Font Size**: 
  - Small: 12px/14px
  - Medium: 14px/16px (default)
  - Large: 16px/18px

## WCAG AA Compliance

All components meet WCAG AA accessibility standards:

- **Color Contrast**: All text meets ≥4.5:1, interactive elements meet ≥3:1
- **Focus Indicators**: Clear keyboard focus states with brand color outlines
- **Semantic HTML**: Proper heading hierarchy, form labels, ARIA attributes
- **Keyboard Navigation**: All interactive elements accessible via keyboard
- **Screen Readers**: ARIA labels and roles for icon buttons and complex components

## Example Prompts

### Travel & Booking
- "Create a flight selector with airline logo, flight number, departure/arrival cities and times, duration, price, and on-time status badge"
- "Build a hotel room card with image carousel, room type, bed configuration, amenities badges, price per night, and book now button"
- "Make a seat selection grid for an airplane with rows A-F, columns 1-30, aisle after column 3, showing available, occupied, selected, and premium seats with a legend"

### E-commerce
- "Create a product card with image, title, price, star rating, availability badge, and add to cart button"
- "Build a size selector with radio buttons for XS, S, M, L, XL and color swatches as selectable chips"
- "Make a checkout stepper showing shipping address, payment method, and order review steps with the second step active"

### Forms & Data Entry
- "Create a multi-step booking form with date picker for check-in/check-out, room type dropdown, number of guests slider, and special requests text area"
- "Build a preferences panel with checkboxes for email notifications, push notifications, SMS alerts, and a save button"
- "Make a search filter with multi-select for categories, price range slider, and date range picker"

### Data Display
- "Create a trip summary card showing flight details, hotel booking, car rental with icons, dates, and confirmation numbers"
- "Build a notification list item with icon, message text, timestamp, and mark as read button"
- "Make a status dashboard with badges for completed, pending, and failed tasks with counts"

## Tech Stack

### Frontend
- **React 18**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **Mantine UI 7**: Base component library
- **Babel Standalone**: JSX transformation for dynamic code execution
- **Tabler Icons**: Icon library

### Backend
- **Express**: Web server framework
- **TypeScript**: Type safety
- **Anthropic SDK**: Claude AI integration
- **OpenAI SDK**: GPT-4 integration
- **tsx**: TypeScript execution
- **dotenv**: Environment configuration

### Primitives
- Custom React components wrapping Mantine
- Inline styles with theme-aware values
- Full TypeScript interfaces
- Comprehensive accessibility support

## File Structure

```
chat-widget-builder/
├── backend/
│   ├── src/
│   │   ├── server.ts              # Express API server
│   │   └── generate-widget.ts     # AI generation logic
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── primitives/            # 18 primitive components
│   │   │   ├── library.json       # Complete API documentation
│   │   │   ├── Card.tsx
│   │   │   ├── Stack.tsx
│   │   │   ├── Group.tsx
│   │   │   ├── Text.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── IconButton.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── MultiSelectInput.tsx
│   │   │   ├── Menu.tsx
│   │   │   ├── Checkbox.tsx
│   │   │   ├── RadioButton.tsx
│   │   │   ├── Slider.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── SelectableListItem.tsx
│   │   │   ├── Grid.tsx
│   │   │   ├── Carousel.tsx
│   │   │   ├── Stepper.tsx
│   │   │   ├── DatePicker.tsx
│   │   │   └── index.tsx
│   │   ├── theme/
│   │   │   └── ThemeProvider.tsx  # Widget theme system
│   │   ├── utils/
│   │   │   └── colors.ts          # WCAG color utilities
│   │   ├── components/
│   │   │   ├── ComponentBuilder.tsx  # Builder UI
│   │   │   └── ComponentLibrary.tsx  # Library catalog
│   │   ├── types.ts
│   │   └── App.tsx
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## Development Notes

### Dynamic Code Execution
- Uses `new Function()` with Babel transformation
- TypeScript preset strips type annotations
- React hooks (useState, useEffect, etc.) injected into execution context
- All primitives available in scope
- Not suitable for production without sandboxing

### Theme Inheritance
- All components wrapped in `WidgetThemeProvider`
- Theme values accessed via `useWidgetTheme()` hook
- Automatic roundness, brand color, and WCAG compliance
- No manual color/radius calculations needed

### Adding New Primitives
1. Create component in `frontend/src/primitives/YourComponent.tsx`
2. Export from `frontend/src/primitives/index.tsx`
3. Add documentation to `frontend/src/primitives/library.json`
4. Add examples to ComponentLibrary.tsx
5. Backend automatically loads updated library.json

## Limitations & Considerations

- **Security**: Dynamic code execution uses `new Function()` - suitable for prototyping, not production deployment
- **State**: No persistent storage - generated components reset on refresh
- **Primitives**: AI can only use provided primitives, cannot create custom components
- **API Keys**: Requires active Anthropic and/or OpenAI API keys
- **Performance**: Large components may be slow to generate (30-60 seconds)
- **Browser Support**: Modern browsers only (ES2020+)

## License

MIT
