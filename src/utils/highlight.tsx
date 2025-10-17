import { Fragment } from 'react';

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const highlightTokens = (text: string, tokens: string[]) => {
  const lowerTokens = Array.from(
    new Set(tokens.map((token) => token.toLowerCase()).filter(Boolean))
  );

  if (lowerTokens.length === 0) {
    return text;
  }

  const pattern = lowerTokens.map(escapeRegExp).join('|');
  if (!pattern) return text;

  const regex = new RegExp(`(${pattern})`, 'gi');
  const segments = text.split(regex);

  return segments.map((segment, index) => {
    const isMatch = lowerTokens.includes(segment.toLowerCase());

    if (!isMatch) {
      return <Fragment key={`${segment}-${index}`}>{segment}</Fragment>;
    }

    return (
      <mark key={`${segment}-${index}`} className="highlight-mark">
        {segment}
      </mark>
    );
  });
};
