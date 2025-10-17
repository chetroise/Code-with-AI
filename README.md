# AI Prompt Gallery

A curated gallery of AI prompts with search, category filters, tag filters, and clipboard support built with React, TypeScript, and Vite.

## Features

- 🔍 **Search**: Debounced search across prompt titles, descriptions, usage tips, and tags
- 🗂️ **Category Filters**: Toggle categories to narrow results
- 🏷️ **Tag Filters**: Select multiple tags for precise filtering
- ✨ **Highlighting**: Automatically highlights matching search terms
- 📋 **Copy to Clipboard**: One-click prompt copy with success feedback
- 🧱 **Responsive Layout**: CSS grid layout with empty state messaging
- ♿ **Accessible UX**: Keyboard-friendly controls with ARIA labels and no-JS fallback messaging

## Getting Started

```bash
npm install
npm run dev
```

Open the app at [http://localhost:5173](http://localhost:5173/).

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the production bundle |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run Vitest + React Testing Library suite |
| `npm run type-check` | Type-check the project |
| `npm run lint` | Run ESLint across the codebase |

## Updating Prompt Data

Prompt data lives in [`src/data/prompts.ts`](src/data/prompts.ts) as a typed array. To add or update prompts:

1. Open `src/data/prompts.ts`
2. Append a new prompt object to the `prompts` array
3. Ensure the object follows the `Prompt` interface (id, title, description, prompt, usageTips, tags, category, createdAt)
4. Use one of the allowed categories from [`src/types/prompt.ts`](src/types/prompt.ts)
5. Keep tags lowercase and descriptive (e.g., `team-management`)

### Example Prompt Object

```ts
{
  id: 'design-sprint-brief',
  title: 'Design Sprint Brief Generator',
  description: 'Transform problem statements into an actionable design sprint brief.',
  prompt: 'You are a Design Sprint facilitator... Opportunity area: {{opportunity}}',
  usageTips: [
    'Use real customer quotes inside the opportunity area for richer context.',
    'Ask for Lightning Demo inspirations tailored to the sprint goals.'
  ],
  tags: ['ux', 'innovation', 'workshop'],
  category: 'Design',
  createdAt: '2023-12-01'
}
```

> ℹ️ Need more detailed guidance? Check out [GALLERY_GUIDE.md](GALLERY_GUIDE.md) for project structure, testing, and customization tips.

## Testing Strategy

The project uses Vitest with React Testing Library:

- `src/__tests__/filtering.test.ts` validates the filtering utility
- `src/__tests__/usePromptFilters.test.ts` covers combined filter state
- `src/__tests__/PromptCard.test.tsx` ensures the copy-to-clipboard feature works and highlights search matches

Run the suite with:

```bash
npm test
```

## Accessibility & Fallbacks

- Semantic HTML structure (`<main>`, `<header>`, `<article>`)
- ARIA labels on interactive elements
- Visible focus states on buttons and chips
- `<noscript>` messaging for users without JavaScript

## License

MIT License © 2024
