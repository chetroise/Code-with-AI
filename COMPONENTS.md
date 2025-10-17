# UI Component Reference

This document describes the reusable UI components available in the gallery shell, along with usage examples and customization guidelines.

## Button Components

### Primary Button (.btn-primary)
Prominent call-to-action button with gradient background and hover effects.

```html
<button class="btn btn-primary">
    <span>Explore Gallery</span>
</button>
```

### Secondary Button (.btn-secondary)
Complementary action button with subtle border and shadow.

```html
<button class="btn btn-secondary">
    <span>Quick Start</span>
</button>
```

### Outline Button (.btn-outline)
Minimal button style for tertiary actions.

```html
<button class="btn btn-outline">
    <svg class="w-5 h-5 mr-2"><!-- icon --></svg>
    <span>Share</span>
</button>
```

## Badge Components

### Default Badge (.badge)
Small label or tag element for metadata display.

```html
<span class="badge badge-sm">AI</span>
```

### Primary Badge (.badge-primary)
Emphasized badge for active states or highlighting.

```html
<button class="badge badge-primary">All</button>
```

## Tag Pill Components

### Tag Pill (.tag-pill)
Interactive pill for category filtering with emoji icons.

```html
<button class="tag-pill">
    <span class="icon">🎨</span>
    <span>Art</span>
</button>
```

### Active Tag Pill (.tag-pill-active)
Currently selected category pill with gradient background.

```html
<button class="tag-pill tag-pill-active">
    <span class="icon">💻</span>
    <span>Code</span>
</button>
```

## Card Components

### Glass Card (.glass-card)
Frosted glass effect card with backdrop blur for sidebar panels.

```html
<div class="glass-card p-6">
    <h3 class="text-lg font-semibold mb-4">Card Title</h3>
    <p>Card content...</p>
</div>
```

### Gallery Card (.gallery-card)
Main content card with image area and metadata section.

```html
<div class="gallery-card group">
    <div class="relative aspect-square overflow-hidden rounded-t-xl bg-gradient-to-br from-purple-200 to-pink-200">
        <!-- Image content -->
    </div>
    <div class="p-5">
        <h3 class="font-semibold text-lg mb-2">Card Title</h3>
        <p class="text-sm text-slate-600 dark:text-slate-400 mb-4">Description</p>
        <!-- Badges and metadata -->
    </div>
</div>
```

## Icon Wrappers

### SVG Icons
All icons use inline SVG with consistent sizing and stroke styling.

```html
<!-- 16x16 icon -->
<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="..."></path>
</svg>

<!-- 20x20 icon -->
<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="..."></path>
</svg>

<!-- 24x24 icon -->
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="..."></path>
</svg>
```

## Design Tokens

### Color Palette
- **Primary**: Blue shades (`primary-50` through `primary-900`)
- **Accent**: Purple/Magenta shades (`accent-50` through `accent-900`)
- **Gradients**: Combined primary and accent colors for visual interest

### Glassmorphism
- Background: Semi-transparent white/dark with backdrop blur
- Border: Subtle with low opacity
- Shadow: Soft, elevated appearance
- Implemented via CSS custom properties in `:root`

### Animations
- **fade-in**: Smooth opacity transition (0.5s)
- **slide-up**: Vertical entrance with fade (0.6s)
- **slide-down**: Dropdown menu reveal (0.3s)
- **scale-in**: Pop-in effect (0.3s)

### Spacing Rhythm
Following Tailwind's spacing scale:
- Cards: `p-5` or `p-6` (1.25rem / 1.5rem)
- Sections: `py-20` or `py-32` on large screens
- Gaps: `gap-4`, `gap-6`, `gap-8` for flex/grid layouts

## Accessibility Features

### Focus States
All interactive elements have visible focus outlines:
```css
.btn:focus-visible {
    outline: 2px solid rgba(14, 165, 233, 0.65);
    outline-offset: 3px;
}
```

### Color Contrast
- Light mode: Dark text on light backgrounds (WCAG AA compliant)
- Dark mode: Light text on dark backgrounds with sufficient contrast
- Interactive elements use high-contrast colors in both modes

### Semantic HTML
- Proper heading hierarchy (h1 → h2 → h3)
- Landmark elements (header, nav, main, section, aside, footer)
- ARIA labels on icon-only buttons
- Accessible form controls

## Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (sm to lg)
- **Desktop**: > 1024px (lg+)

Key responsive behaviors:
- Navigation collapses to hamburger menu on mobile
- Gallery grid adjusts from 1 to 3 columns based on screen size
- Sidebar stacks above content on mobile
- Buttons expand to full width on small screens
