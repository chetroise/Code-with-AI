# Code with AI – Modern Gallery Shell

This project showcases a modern, responsive UI shell for an AI-generated gallery experience. The interface is built with semantic HTML, Tailwind CSS via CDN, and expressive design accents such as gradients, glassmorphism, and micro-interactions.

## Features

- **Responsive layout** with sticky navigation, hero banner, sidebar tools, gallery grid, and polished footer
- **Reusable UI elements** including buttons, badges, pills, and glass cards with curated motion
- **Accessibility-first** design with focus outlines, color-contrast aware palette, and reduced-motion friendly animations
- **Theme awareness** with automatic light/dark detection and manual toggles stored in `localStorage`

## Getting Started

This project has no build step – open `index.html` directly in your browser or serve it with any static file server.

```bash
# Using Python
python3 -m http.server

# Or with Node.js
npx serve
```

## File Structure

```
.
├── index.html   # Application shell and layout
├── script.js    # Interactivity (theme toggle, menu, motion helpers)
├── styles.css   # Global design tokens and component styling
└── .gitignore
```

## Customization

- Update component styles in `styles.css` to refine shadows, spacing, or glass effects
- Tailor the hero copy, gallery cards, and footer links directly in `index.html`
- Hook up API calls or dynamic data by extending handlers in `script.js`

Enjoy exploring and customizing the gallery experience!
