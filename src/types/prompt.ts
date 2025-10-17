export type PromptCategory =
  | "creative-writing"
  | "design"
  | "marketing"
  | "productivity"
  | "storytelling"
  | "technical"
  | "wellness";

export interface Prompt {
  title: string;
  description: string;
  tags: string[];
  category: PromptCategory;
  previewImageUrl: string;
}

export interface PromptCollection {
  prompts: Prompt[];
  categories: PromptCategory[];
}
