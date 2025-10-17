# Prompt Gallery

A modern, responsive web application for discovering and exploring AI prompts. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- 🌙 Dark mode support
- 📱 Mobile-first approach
- ⚡ Fast performance with Next.js 14 App Router
- 🎯 TypeScript for type safety
- 🔍 Curated collection of AI prompts across multiple categories

## Tech Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3 with custom design tokens
- **Code Quality:** ESLint, Prettier
- **Fonts:** Inter & JetBrains Mono (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd project
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check for code issues
- `npm run format` - Check code formatting with Prettier
- `npm run format:write` - Fix code formatting issues automatically

## Project Structure

```
project/
├── src/
│   ├── app/              # Next.js App Router pages and layouts
│   │   ├── layout.tsx    # Root layout with metadata and shared UI
│   │   ├── page.tsx      # Home page
│   │   └── globals.css   # Global styles and design tokens
│   ├── components/       # Reusable React components
│   ├── data/            # Static data files
│   │   └── prompts.json # Prompt collection data
│   ├── lib/             # Utility functions and helpers
│   ├── styles/          # Additional style files
│   └── types/           # TypeScript type definitions
│       └── prompt.ts    # Prompt-related types
├── public/              # Static assets
├── .eslintrc.json      # ESLint configuration
├── .prettierrc         # Prettier configuration
├── .editorconfig       # Editor configuration
├── tailwind.config.ts  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Project dependencies and scripts
```

## Design Tokens

The application uses CSS custom properties for consistent theming:

### Colors

- Primary: Indigo shades for key actions and highlights
- Secondary: Cyan shades for secondary elements
- Accent: Amber shades for emphasis
- Surface: Background colors for cards and containers
- Muted: Text colors for secondary content

### Typography

- Font Family: Inter (primary), JetBrains Mono (code)
- Font Sizes: From xs (0.75rem) to 3xl (2.25rem)
- Line Heights: tight, snug, and relaxed variants

### Spacing

- Custom spacing scale: xs, sm, md, lg, xl, 2xl
- Consistent padding and margins throughout

## Customization

### Adding New Prompts

Edit `src/data/prompts.json` to add or modify prompts:

```json
{
  "title": "Your Prompt Title",
  "description": "A detailed description of what this prompt does",
  "tags": ["tag1", "tag2", "tag3"],
  "category": "creative-writing",
  "previewImageUrl": "https://example.com/image.jpg"
}
```

### Modifying Design Tokens

Edit CSS variables in `src/app/globals.css` to customize the design system:

```css
:root {
  --color-primary: #6366f1;
  --font-family-sans: var(--font-sans), sans-serif;
  --space-md: 1rem;
  /* ... more tokens */
}
```

### Extending Tailwind Configuration

Modify `tailwind.config.ts` to add custom utilities or extend the theme:

```typescript
theme: {
  extend: {
    colors: {
      // Add custom colors
    },
  },
}
```

## Contributing

1. Follow the existing code style and conventions
2. Run `npm run lint` and `npm run format:write` before committing
3. Write meaningful commit messages
4. Test your changes thoroughly

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please open an issue on GitHub.
