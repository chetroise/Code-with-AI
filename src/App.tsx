import { useMemo } from 'react';
import { prompts, getCategories, getTags } from './data/prompts';
import { usePromptFilters } from './hooks/usePromptFilters';
import { SearchBar } from './components/SearchBar';
import { FilterControls } from './components/FilterControls';
import { GalleryGrid } from './components/GalleryGrid';
import './App.css';

export const App = () => {
  const categories = useMemo(() => getCategories(prompts), []);
  const tags = useMemo(() => getTags(prompts), []);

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

  return (
    <main>
      <header className="app-header">
        <h1 className="app-title">AI Prompt Gallery</h1>
        <p className="app-subtitle">
          Curated prompts for productivity, design, marketing, engineering, learning,
          and research. Search by keyword, filter by category, or browse all.
        </p>
      </header>

      <section className="controls-section">
        <SearchBar
          value={searchInput}
          onChange={setSearchInput}
          placeholder="Search prompts by keyword, tag, or description..."
        />

        <FilterControls
          categories={categories}
          tags={tags}
          selectedCategory={selectedCategory}
          selectedTags={selectedTags}
          onToggleCategory={onToggleCategory}
          onAddTag={onAddTag}
          onRemoveTag={onRemoveTag}
          hasActiveFilters={hasActiveFilters}
          onReset={onReset}
        />
      </section>

      <div className="results-summary">
        Showing <strong>{filteredPrompts.length}</strong> of{' '}
        <strong>{prompts.length}</strong> prompts
      </div>

      <GalleryGrid prompts={filteredPrompts} searchTokens={searchTokens} />

      <footer className="app-footer">
        <p>
          Built with React, TypeScript, and CSS Grid.{' '}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            View on GitHub
          </a>
        </p>
      </footer>
    </main>
  );
};
