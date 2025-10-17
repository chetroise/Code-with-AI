import type { Prompt, Category } from '../types/prompt';

export interface FilterOptions {
  searchTerm: string;
  selectedCategories: Category[];
  selectedTags: string[];
}

const tokenize = (value: string) =>
  value
    .toLowerCase()
    .split(/\s+/)
    .map((token) => token.trim())
    .filter(Boolean);

export const filterPrompts = (
  prompts: Prompt[],
  { searchTerm, selectedCategories, selectedTags }: FilterOptions
): Prompt[] => {
  const tokens = tokenize(searchTerm);

  return prompts.filter((prompt) => {
    if (
      selectedCategories.length > 0 &&
      !selectedCategories.includes(prompt.category)
    ) {
      return false;
    }

    if (
      selectedTags.length > 0 &&
      !selectedTags.every((tag) => prompt.tags.includes(tag))
    ) {
      return false;
    }

    if (tokens.length === 0) {
      return true;
    }

    const haystack = [
      prompt.title,
      prompt.description,
      prompt.prompt,
      prompt.usageTips.join(' '),
      prompt.tags.join(' '),
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
};
