import type { Prompt } from '../types/prompt';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { highlightTokens } from '../utils/highlight';
import './PromptCard.css';

interface PromptCardProps {
  prompt: Prompt;
  searchTokens?: string[];
}

export const PromptCard = ({ prompt, searchTokens = [] }: PromptCardProps) => {
  const { copy, copiedText } = useCopyToClipboard();

  const handleCopyPrompt = () => {
    copy(prompt.prompt);
  };

  const isCopied = copiedText === prompt.prompt;

  return (
    <article className="prompt-card">
      <header className="prompt-card-header">
        <span className="prompt-card-category">{prompt.category}</span>
        <h2 className="prompt-card-title">
          {highlightTokens(prompt.title, searchTokens)}
        </h2>
      </header>

      <p className="prompt-card-description">
        {highlightTokens(prompt.description, searchTokens)}
      </p>

      <section className="prompt-card-content">
        <h3 className="prompt-card-label">Prompt</h3>
        <code className="prompt-card-code">
          {highlightTokens(prompt.prompt, searchTokens)}
        </code>
      </section>

      {prompt.usageTips.length > 0 && (
        <section className="prompt-card-tips">
          <h3 className="prompt-card-label">Usage Tips</h3>
          <ul className="prompt-card-tips-list">
            {prompt.usageTips.map((tip, index) => (
              <li key={index}>{highlightTokens(tip, searchTokens)}</li>
            ))}
          </ul>
        </section>
      )}

      <footer className="prompt-card-footer">
        <div className="prompt-card-tags">
          {prompt.tags.map((tag) => (
            <span key={tag} className="prompt-card-tag">
              {highlightTokens(tag, searchTokens)}
            </span>
          ))}
        </div>
        <button
          className="prompt-card-copy-button"
          onClick={handleCopyPrompt}
          aria-label={isCopied ? 'Prompt copied' : 'Copy prompt to clipboard'}
          disabled={isCopied}
        >
          {isCopied ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          )}
          <span>{isCopied ? 'Copied!' : 'Copy'}</span>
        </button>
      </footer>
    </article>
  );
};
