export type Category =
  | 'Productivity'
  | 'Design'
  | 'Marketing'
  | 'Engineering'
  | 'Learning'
  | 'Research';

export interface Prompt {
  id: string;
  title: string;
  description: string;
  prompt: string;
  usageTips: string[];
  tags: string[];
  category: Category;
  createdAt: string;
}
