# AI Prompt Gallery - Developer Guide

This guide explains how to work with the gallery codebase, update prompts, and extend functionality.

## Project Structure

```
src/
├── components/          # React UI components
│   ├── PromptCard.tsx   # Individual prompt card with copy action
│   ├── GalleryGrid.tsx  # Responsive masonry layout grid
│   ├── SearchBar.tsx    # Debounced search input
│   └── FilterControls.tsx # Category and tag filters
├── data/
│   └── prompts.ts       # Prompt data source (static JSON-like)
├── hooks/
│   ├── useDebounce.ts   # Generic debounce hook
│   ├── usePromptFilters.ts # Combined search + filter state
│   └── useCopyToClipboard.ts # Clipboard API wrapper
├── types/
│   └── prompt.ts        # TypeScript interfaces for Prompt and Category
├── utils/
│   ├── filtering.ts     # Core filtering logic
│   └── highlight.tsx    # Search term highlighting
└── __tests__/           # Test files
```

## Adding New Prompts

To add a new prompt to the gallery:

1. Open `src/data/prompts.ts`
2. Add a new object to the `prompts` array following this structure:

```typescript
{
  id: 'unique-prompt-id',             // kebab-case identifier
  title: 'Your Prompt Title',         // Human-readable title
  description: 'Brief description',   // One-sentence summary
  prompt: 'The actual prompt text',   // The AI prompt with {{placeholders}}
  usageTips: [                        // Array of usage tips
    'Tip one',
    'Tip two'
  ],
  tags: ['tag1', 'tag2'],             // Lowercase tags for filtering
  category: 'Productivity',           // Must match Category type
  createdAt: '2024-01-01',            // ISO date string
}
```

### Category Options

Available categories (defined in `src/types/prompt.ts`):
- `Productivity`
- `Design`
- `Marketing`
- `Engineering`
- `Learning`
- `Research`

To add a new category:
1. Update the `Category` type in `src/types/prompt.ts`
2. Add prompts with the new category

### Tags Best Practices

- Use lowercase kebab-case for consistency
- Keep tags specific but reusable
- Common tags: `team-management`, `async`, `ux`, `workshop`, `refactoring`, `architecture`

## Search & Filter Features

### Search Behavior

The search feature uses **token-based matching**:
- Splits search input into individual words (tokens)
- Searches across title, description, prompt content, usage tips, and tags
- **All tokens must match** for a prompt to be included (AND logic)
- Case-insensitive matching
- Debounced by 250ms to reduce re-renders

Example:
- Search: `"design sprint"` → Matches prompts containing both "design" AND "sprint"

### Filter Logic

Filters combine with the following rules:
- **Category**: Single-select (toggle on/off)
- **Tags**: Multi-select (prompts must have ALL selected tags)
- **Search + Filters**: All conditions are combined with AND logic

### Highlighting

Matched search terms are highlighted in:
- Prompt title
- Description
- Prompt content
- Usage tips
- Tags

The highlighting uses `<mark>` elements with custom CSS styling.

## State Management

The gallery uses React hooks for state management:

### `usePromptFilters`

Central hook that manages:
- Search input and debounced search term
- Selected category and tags
- Filtered prompt results
- Active filter status

**Usage:**
```typescript
const {
  searchInput,
  searchTokens,
  filteredPrompts,
  selectedCategory,
  selectedTags,
  hasActiveFilters,
  setSearchInput,
  onToggleCategory,
  onAddTag,
  onRemoveTag,
  onReset,
} = usePromptFilters(prompts);
```

### `useCopyToClipboard`

Handles clipboard operations with visual feedback:
```typescript
const { copy, copiedText } = useCopyToClipboard();

// Copy text
await copy(prompt.prompt);

// Check if specific text was copied
const isCopied = copiedText === prompt.prompt;
```

## Testing

Tests are written with **Vitest** and **React Testing Library**.

### Running Tests

```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:ui

# Run tests with coverage
npm test -- --coverage
```

### Test Files

- `src/__tests__/filtering.test.ts` - Tests filtering logic
- `src/__tests__/PromptCard.test.tsx` - Tests copy action and rendering
- `src/__tests__/usePromptFilters.test.ts` - Tests filter state management

### Writing New Tests

When adding features, write tests that cover:
1. **Rendering**: Component displays expected content
2. **User interaction**: Clicks, inputs work correctly
3. **Filter logic**: Search and filters produce correct results
4. **Edge cases**: Empty states, no results, special characters

Example test:
```typescript
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PromptCard } from '../components/PromptCard';

describe('PromptCard', () => {
  it('should render prompt title', () => {
    render(<PromptCard prompt={mockPrompt} />);
    expect(screen.getByText('Test Prompt')).toBeInTheDocument();
  });
});
```

## Styling

The gallery uses **vanilla CSS** with a modern design system:

### Design Tokens

Colors:
- Primary: `#4f46e5` (Indigo)
- Secondary: `#0e9090` (Teal)
- Background: Gradient overlay with blur effects
- Text: `#111827` (Gray-900)

Typography:
- Font family: Inter, Segoe UI, system-ui
- Heading: `clamp(2.25rem, 4vw, 3rem)`

### Responsive Design

The gallery is fully responsive:
- **Mobile-first** approach
- CSS Grid with `auto-fit` for adaptive columns
- Breakpoint: `768px` for tablet/desktop

Key responsive classes:
```css
.gallery-grid {
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}

@media (min-width: 768px) {
  /* Desktop adjustments */
}
```

## Performance Optimizations

1. **Debounced Search**: 250ms delay prevents excessive filtering
2. **Memoization**: `useMemo` for filtered results and computed values
3. **CSS Grid**: Browser-native layout (no JS layout calculations)
4. **Lazy Filtering**: Only re-filters when dependencies change

## Accessibility

The gallery follows accessibility best practices:

- Semantic HTML (`<article>`, `<section>`, `<header>`, `<footer>`)
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators on all interactive elements
- Screen reader announcements for state changes
- `<noscript>` fallback message

## Browser Support

Modern browsers with support for:
- CSS Grid
- CSS Custom Properties
- ES2020 JavaScript
- Clipboard API (copy feature)

### No-JS Fallback

A `<noscript>` message displays when JavaScript is disabled, guiding users to enable it or view the README for static prompt content.

## Development Workflow

### Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run tests
npm test

# Type check
npm run type-check

# Lint code
npm run lint
```

### Adding a Feature

1. Define types in `src/types/`
2. Implement logic in `src/utils/` or `src/hooks/`
3. Create/update components in `src/components/`
4. Write tests in `src/__tests__/`
5. Update this guide if needed

### Code Style

- Use TypeScript strict mode
- Prefer functional components with hooks
- Use explicit types (avoid `any`)
- Follow existing naming conventions
- Add JSDoc comments for complex functions

## Common Tasks

### Update Existing Prompt

1. Find the prompt by `id` in `src/data/prompts.ts`
2. Update the desired fields
3. Save the file (hot-reload will update the UI)

### Change Filter Behavior

Edit `src/utils/filtering.ts` → `filterPrompts()` function

### Adjust Debounce Delay

Edit `src/hooks/usePromptFilters.ts` → Change the `250` value in:
```typescript
const debouncedSearch = useDebounce(searchInput.trim(), 250);
```

### Customize Empty State

Edit `src/components/GalleryGrid.tsx` → Update the empty state JSX

## Deployment

The gallery is a static single-page application that can be deployed to:

- **Vercel**: `npm run build` + connect to Git repo
- **Netlify**: Deploy `dist/` folder after build
- **GitHub Pages**: Use `vite-plugin-github-pages`
- **Any static host**: Build and upload `dist/` folder

### Build for Production

```bash
npm run build
```

Outputs optimized files to `dist/` directory.

## Future Enhancements

Potential features to consider:

- **URL state persistence**: Encode filters in query params
- **Favorites system**: Local storage for bookmarked prompts
- **Export prompts**: Download as JSON or Markdown
- **Prompt versioning**: Track changes over time
- **Analytics**: Track popular prompts and searches
- **Server-side search**: For very large datasets (100+ prompts)
- **Dark mode**: Theme toggle

## Troubleshooting

### Search not working
- Check the `debouncedSearch` value in DevTools
- Verify `searchTokens` are being generated
- Test `filterPrompts()` function directly

### Filters not applying
- Verify `selectedCategory` and `selectedTags` state
- Check if `filteredPrompts` dependencies are correct
- Review `filterPrompts()` logic in `src/utils/filtering.ts`

### Copy button not working
- Check browser console for Clipboard API errors
- Verify HTTPS or localhost (Clipboard API requirement)
- Test `useCopyToClipboard` hook in isolation

## Contributing

When contributing to this project:

1. Run tests before committing: `npm test`
2. Type check: `npm run type-check`
3. Lint code: `npm run lint`
4. Update this guide if you add features
5. Add tests for new functionality

## License

MIT
