import { useCallback, useRef, useState } from 'react';

const useStableTimeout = () => {
  const timeoutRef = useRef<number | null>(null);

  const set = useCallback((handler: () => void, delay: number) => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(handler, delay);
  }, []);

  const clear = useCallback(() => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  return { set, clear };
};

const fallbackCopy = (text: string) => {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    const selection = document.getSelection();
    const selected = selection ? selection.rangeCount > 0 ? selection.getRangeAt(0) : null : null;
    textarea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textarea);
    if (selected && selection) {
      selection.removeAllRanges();
      selection.addRange(selected);
    }
    return successful;
  } catch (error) {
    console.warn('Fallback copy failed', error);
    return false;
  }
};

export const useCopyToClipboard = () => {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const timeout = useStableTimeout();

  const copy = useCallback(async (text: string) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const success = fallbackCopy(text);
        if (!success) throw new Error('Clipboard API unavailable');
      }

      setCopiedText(text);
      timeout.set(() => setCopiedText(null), 2000);
      return true;
    } catch (error) {
      console.warn('Failed to copy to clipboard:', error);
      setCopiedText(null);
      timeout.clear();
      return false;
    }
  }, [timeout]);

  return { copy, copiedText };
};
