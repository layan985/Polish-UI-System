# Polish UI System

> **Earlier software/UI project.** My current work is focused on applied economics, causal inference, AI and labor markets, research software, and reproducible data infrastructure. See [MarketMind](https://github.com/layan985/marketmind), the [MENA Open Data & Evidence Lab](https://github.com/layan985/mena-open-evidence-lab), and the [Econometrics Notebook Library](https://github.com/layan985/econometrics-notebook-library). — **Layan Oraidi** (also appearing in some award/academic records as **Layan Aloreidi**)

A clean, reusable UI component system built with Next.js, TypeScript, and CSS Modules. Designed for dashboards and SaaS products.

## What This Is

Polish is a lightweight, dependency-free component library that provides essential UI components for building modern web applications. It emphasizes clean design, accessibility, and developer experience.

## Component List

- **Button** - Multiple variants (primary, secondary, ghost, danger) and sizes with loading states
- **Input** - Text input with label, hint, error messages, and prefix/suffix support
- **Select** - Styled native select dropdown with label and error handling
- **Textarea** - Multi-line text input with label and error support
- **Card** - Container component with header, content, and footer slots
- **Badge** - Status indicators with multiple variants (neutral, success, warning, danger, info)
- **Table** - Styled table component with hover effects and empty state support
- **Modal** - Dialog component with overlay, ESC key support, and action slots
- **Toast** - Lightweight notification system with auto-dismiss
- **Skeleton** - Loading placeholder component with shimmer animation
- **Container** - Layout utility for consistent max-width and padding

## Usage Examples

### Button

```tsx
import { Button } from "@/src/components/ui/Button";

<Button variant="primary" size="md" loading={isLoading}>
  Submit
</Button>

<Button startIcon={<Icon />} endIcon={<ArrowIcon />}>
  With Icons
</Button>
```

### Input

```tsx
import { Input } from "@/src/components/ui/Input";

<Input
  label="Email"
  hint="We'll never share your email"
  error={errors.email}
  prefix="@"
  placeholder="username"
/>
```

### Card

```tsx
import { Card } from "@/src/components/ui/Card";

<Card
  header={<h3>Card Title</h3>}
  footer={<Button>Action</Button>}
>
  Card content goes here
</Card>
```

### Toast

```tsx
import { useToast } from "@/src/components/ui/Toast";

const { showToast } = useToast();

showToast("Success!", "success");
showToast("Error occurred", "error");
showToast("Information", "info");
```

## Styling Approach

Polish uses CSS custom properties (CSS variables) for theming and design tokens:

- **Design Tokens** (`src/styles/tokens.css`) - Spacing, border radius, shadows, transitions
- **Theme** (`src/styles/theme.css`) - Colors, backgrounds, text colors

All components use CSS Modules for scoped styling, ensuring no style conflicts and easy customization.

### Design Tokens

The system follows an 8px grid for consistent spacing:
- `--spacing-1` through `--spacing-24`
- `--radius-sm` through `--radius-full`
- `--shadow-sm` through `--shadow-xl`

### Customization

Override CSS variables in your global styles or component-level CSS to customize the appearance:

```css
:root {
  --color-primary: #your-color;
  --spacing-4: 1.5rem;
}
```

## Local Setup

1. **Install dependencies**

```bash
npm install
```

2. **Run development server**

```bash
npm run dev
```

3. **Open browser**

Navigate to [http://localhost:3000](http://localhost:3000)

4. **View component showcase**

Visit [http://localhost:3000/demo](http://localhost:3000/demo) to see all components in action

## Build

```bash
npm run build
npm start
```

## Roadmap

- [ ] Dark mode support
- [ ] Additional form components (Checkbox, Radio, Switch)
- [ ] Dropdown/Menu component
- [ ] Tooltip component
- [ ] Accordion component
- [ ] Tabs component
- [ ] Date picker
- [ ] More comprehensive documentation
- [ ] Storybook integration
- [ ] Unit tests

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **CSS Modules**
- **React 19**

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on contributing to this project.
