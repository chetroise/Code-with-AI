import { describe, expect, it } from 'vitest';
import type { Prompt } from '../types/prompt';
import { filterPrompts } from '../utils/filtering';

const mockPrompts: Prompt[] = [
  {
    id: '1',
    title: 'Daily Standup Synthesizer',
    description: 'Condense async updates into stand-up reports',
    prompt: 'Summarize the updates',
    usageTips: ['Use bullet points'],
    tags: ['productivity', 'team'],
    category: 'Productivity',
    createdAt: '2024-01-01',
  },
  {
    id: '2',
    title: 'Design Sprint Brief',
    description: 'Transform problem into actionable sprint brief',
    prompt: 'Create a design sprint',
    usageTips: ['Include personas'],
    tags: ['ux', 'workshop'],
    category: 'Design',
    createdAt: '2024-01-02',
  },
  {
    id: '3',
    title: 'Refactor Gameplan',
    description: 'Outline iterative refactor plan',
    prompt: 'Propose a refactor',
    usageTips: ['Highlight quick wins'],
    tags: ['refactoring', 'architecture'],
    category: 'Engineering',
    createdAt: '2024-01-03',
  },
];

describe('filterPrompts', () => {
  it('should return all prompts when no filters are applied', () => {
    const result = filterPrompts(mockPrompts, {
      searchTerm: '',
      selectedCategories: [],
      selectedTags: [],
    });

    expect(result).toHaveLength(3);
  });

  it('should filter by search term in title', () => {
    const result = filterPrompts(mockPrompts, {
      searchTerm: 'design',
      selectedCategories: [],
      selectedTags: [],
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });

  it('should filter by search term in description', () => {
    const result = filterPrompts(mockPrompts, {
      searchTerm: 'refactor',
      selectedCategories: [],
      selectedTags: [],
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('3');
  });

  it('should filter by search term in tags', () => {
    const result = filterPrompts(mockPrompts, {
      searchTerm: 'productivity',
      selectedCategories: [],
      selectedTags: [],
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('should filter by category', () => {
    const result = filterPrompts(mockPrompts, {
      searchTerm: '',
      selectedCategories: ['Engineering'],
      selectedTags: [],
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('3');
  });

  it('should filter by tag', () => {
    const result = filterPrompts(mockPrompts, {
      searchTerm: '',
      selectedCategories: [],
      selectedTags: ['ux'],
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });

  it('should combine search term and category filters', () => {
    const result = filterPrompts(mockPrompts, {
      searchTerm: 'stand',
      selectedCategories: ['Productivity'],
      selectedTags: [],
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('should combine all filters', () => {
    const result = filterPrompts(mockPrompts, {
      searchTerm: 'design',
      selectedCategories: ['Design'],
      selectedTags: ['ux'],
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });

  it('should return empty array when no matches found', () => {
    const result = filterPrompts(mockPrompts, {
      searchTerm: 'nonexistent',
      selectedCategories: [],
      selectedTags: [],
    });

    expect(result).toHaveLength(0);
  });

  it('should be case insensitive', () => {
    const result = filterPrompts(mockPrompts, {
      searchTerm: 'DESIGN',
      selectedCategories: [],
      selectedTags: [],
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });
});
