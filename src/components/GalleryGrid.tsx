import type { Prompt } from '../types/prompt';
import { PromptCard } from './PromptCard';
import './GalleryGrid.css';

interface GalleryGridProps {
  prompts: Prompt[];
  searchTokens?: string[];
}

export const GalleryGrid = ({ prompts, searchTokens = [] }: GalleryGridProps) => {
  if (prompts.length === 0) {
    return (
      <section className="empty-state">
        <div className="empty-state-icon">
          <svg
            width="72"
            height="72"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <h2 className="empty-state-heading">No prompts found</h2>
        <p className="empty-state-message">
          Try adjusting your search or clearing active filters to find what you're
          looking for.
        </p>
      </section>
    );
  }

  return (
    <section className="gallery-grid">
      {prompts.map((prompt) => (
        <PromptCard key={prompt.id} prompt={prompt} searchTokens={searchTokens} />
      ))}
    </section>
  );
};
