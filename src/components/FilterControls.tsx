import { useState, type ChangeEvent } from 'react';
import type { Category } from '../types/prompt';
import './FilterControls.css';

interface FilterControlsProps {
  categories: Category[];
  tags: string[];
  selectedCategory: Category | null;
  selectedTags: string[];
  onToggleCategory: (category: Category) => void;
  onAddTag: (tag: string) => void;
  onRemoveTag: (tag: string) => void;
  hasActiveFilters: boolean;
  onReset: () => void;
}

export const FilterControls = ({
  categories,
  tags,
  selectedCategory,
  selectedTags,
  onToggleCategory,
  onAddTag,
  onRemoveTag,
  hasActiveFilters,
  onReset,
}: FilterControlsProps) => {
  const [pendingTag, setPendingTag] = useState('');

  const handleTagChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    if (!value) return;
    onAddTag(value);
    setPendingTag('');
  };

  return (
    <div className="filter-controls">
      <div className="filter-section">
        <div className="filter-header">
          <h3 className="filter-label">Category</h3>
          {hasActiveFilters && (
            <button
              className="filter-reset-button"
              onClick={onReset}
              aria-label="Clear all filters"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="1 4 1 10 7 10" />
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
              </svg>
              Reset
            </button>
          )}
        </div>
        <div className="filter-chips">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-chip ${
                selectedCategory === category ? 'filter-chip-active' : ''
              }`}
              onClick={() => onToggleCategory(category)}
              aria-pressed={selectedCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3 className="filter-label">Tags</h3>
        <label className="filter-select-label">
          <span className="visually-hidden">Filter by tag</span>
          <select
            className="filter-select"
            value={pendingTag}
            onChange={handleTagChange}
            aria-label="Filter prompts by tag"
          >
            <option value="">Select a tag</option>
            {tags
              .filter((tag) => !selectedTags.includes(tag))
              .map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
          </select>
        </label>

        {selectedTags.length > 0 && (
          <div className="filter-chips filter-chips-selected" role="list">
            {selectedTags.map((tag) => (
              <button
                key={tag}
                className="filter-chip filter-chip-removable"
                onClick={() => onRemoveTag(tag)}
                aria-label={`Remove ${tag} tag filter`}
                role="listitem"
              >
                {tag}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
