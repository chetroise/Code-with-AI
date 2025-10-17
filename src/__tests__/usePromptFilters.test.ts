import { describe, expect, it } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { usePromptFilters } from '../hooks/usePromptFilters';
import type { Prompt } from '../types/prompt';

const mockPrompts: Prompt[] = [
  {
    id: '1',
    title: 'Daily Standup',
    description: 'Generate stand-up reports',
    prompt: 'Summarize updates',
    usageTips: ['Use bullet points'],
    tags: ['productivity', 'team'],
    category: 'Productivity',
    createdAt: '2024-01-01',
  },
  {
    id: '2',
    title: 'Design Sprint',
    description: 'Create sprint briefs',
    prompt: 'Build a design sprint',
    usageTips: ['Include personas'],
    tags: ['ux', 'workshop'],
    category: 'Design',
    createdAt: '2024-01-02',
  },
  {
    id: '3',
    title: 'Code Refactor',
    description: 'Refactoring strategies',
    prompt: 'Propose refactor plan',
    usageTips: ['Highlight risks'],
    tags: ['refactoring', 'code'],
    category: 'Engineering',
    createdAt: '2024-01-03',
  },
];

describe('usePromptFilters', () => {
  it('should initialize with all prompts', () => {
    const { result } = renderHook(() => usePromptFilters(mockPrompts));
    expect(result.current.filteredPrompts).toHaveLength(3);
  });

  it('should filter by search term with debouncing', async () => {
    const { result } = renderHook(() => usePromptFilters(mockPrompts));

    act(() => {
      result.current.setSearchInput('design');
    });

    await waitFor(
      () => {
        expect(result.current.filteredPrompts).toHaveLength(1);
        expect(result.current.filteredPrompts[0].id).toBe('2');
      },
      { timeout: 300 }
    );
  });

  it('should filter by category', () => {
    const { result } = renderHook(() => usePromptFilters(mockPrompts));

    act(() => {
      result.current.onToggleCategory('Engineering');
    });

    expect(result.current.filteredPrompts).toHaveLength(1);
    expect(result.current.filteredPrompts[0].id).toBe('3');
  });

  it('should toggle category off', () => {
    const { result } = renderHook(() => usePromptFilters(mockPrompts));

    act(() => {
      result.current.onToggleCategory('Design');
    });

    expect(result.current.selectedCategory).toBe('Design');

    act(() => {
      result.current.onToggleCategory('Design');
    });

    expect(result.current.selectedCategory).toBeNull();
    expect(result.current.filteredPrompts).toHaveLength(3);
  });

  it('should add tags', () => {
    const { result } = renderHook(() => usePromptFilters(mockPrompts));

    act(() => {
      result.current.onAddTag('ux');
    });

    expect(result.current.selectedTags).toContain('ux');
    expect(result.current.filteredPrompts).toHaveLength(1);
    expect(result.current.filteredPrompts[0].id).toBe('2');
  });

  it('should remove tags', () => {
    const { result } = renderHook(() => usePromptFilters(mockPrompts));

    act(() => {
      result.current.onAddTag('ux');
      result.current.onAddTag('workshop');
    });

    expect(result.current.selectedTags).toHaveLength(2);

    act(() => {
      result.current.onRemoveTag('ux');
    });

    expect(result.current.selectedTags).toHaveLength(1);
    expect(result.current.selectedTags).toContain('workshop');
  });

  it('should reset all filters', async () => {
    const { result } = renderHook(() => usePromptFilters(mockPrompts));

    act(() => {
      result.current.setSearchInput('test');
      result.current.onToggleCategory('Design');
      result.current.onAddTag('ux');
    });

    act(() => {
      result.current.onReset();
    });

    expect(result.current.searchInput).toBe('');
    expect(result.current.selectedCategory).toBeNull();
    expect(result.current.selectedTags).toHaveLength(0);

    await waitFor(() => {
      expect(result.current.filteredPrompts).toHaveLength(3);
    });
  });

  it('should track hasActiveFilters correctly', async () => {
    const { result } = renderHook(() => usePromptFilters(mockPrompts));

    expect(result.current.hasActiveFilters).toBe(false);

    act(() => {
      result.current.onToggleCategory('Design');
    });

    expect(result.current.hasActiveFilters).toBe(true);

    act(() => {
      result.current.onReset();
    });

    await waitFor(() => {
      expect(result.current.hasActiveFilters).toBe(false);
    });
  });

  it('should generate search tokens', async () => {
    const { result } = renderHook(() => usePromptFilters(mockPrompts));

    act(() => {
      result.current.setSearchInput('design sprint brief');
    });

    await waitFor(
      () => {
        expect(result.current.searchTokens).toContain('design');
        expect(result.current.searchTokens).toContain('sprint');
        expect(result.current.searchTokens).toContain('brief');
      },
      { timeout: 300 }
    );
  });
});
