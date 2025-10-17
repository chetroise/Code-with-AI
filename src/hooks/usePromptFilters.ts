import { useMemo, useState } from 'react';
import type { Category, Prompt } from '../types/prompt';
import { filterPrompts } from '../utils/filtering';
import { useDebounce } from './useDebounce';

export interface PromptFilters {
  searchInput: string;
  searchTokens: string[];
  filteredPrompts: Prompt[];
  selectedCategory: Category | null;
  selectedTags: string[];
  hasActiveFilters: boolean;
  setSearchInput: (value: string) => void;
  onToggleCategory: (category: Category) => void;
  onAddTag: (tag: string) => void;
  onRemoveTag: (tag: string) => void;
  onReset: () => void;
}

export const usePromptFilters = (sourcePrompts: Prompt[]): PromptFilters => {
  const [searchInput, setSearchInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const debouncedSearch = useDebounce(searchInput.trim(), 250);

  const searchTokens = useMemo(() => {
    if (!debouncedSearch) return [];

    return Array.from(
      new Set(
        debouncedSearch
          .toLowerCase()
          .split(/\s+/)
          .filter(Boolean)
      )
    );
  }, [debouncedSearch]);

  const filteredPrompts = useMemo(
    () =>
      filterPrompts(sourcePrompts, {
        searchTerm: debouncedSearch,
        selectedCategories: selectedCategory ? [selectedCategory] : [],
        selectedTags,
      }),
    [sourcePrompts, debouncedSearch, selectedCategory, selectedTags]
  );

  const hasActiveFilters = Boolean(
    searchTokens.length || selectedCategory || selectedTags.length
  );

  const onToggleCategory = (category: Category) => {
    setSelectedCategory((current) => (current === category ? null : category));
  };

  const onAddTag = (tag: string) => {
    setSelectedTags((current) =>
      current.includes(tag) ? current : [...current, tag]
    );
  };

  const onRemoveTag = (tag: string) => {
    setSelectedTags((current) => current.filter((item) => item !== tag));
  };

  const onReset = () => {
    setSearchInput('');
    setSelectedCategory(null);
    setSelectedTags([]);
  };

  return {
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
  };
};
