import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PromptCard } from '../components/PromptCard';
import type { Prompt } from '../types/prompt';

const mockPrompt: Prompt = {
  id: 'test-prompt',
  title: 'Test Prompt',
  description: 'This is a test description',
  prompt: 'You are an assistant. Please {{help}}',
  usageTips: ['Tip one', 'Tip two'],
  tags: ['test', 'example'],
  category: 'Productivity',
  createdAt: '2024-01-01',
};

describe('PromptCard', () => {
  it('should render prompt title', () => {
    render(<PromptCard prompt={mockPrompt} />);
    expect(screen.getByText('Test Prompt')).toBeInTheDocument();
  });

  it('should render prompt description', () => {
    render(<PromptCard prompt={mockPrompt} />);
    expect(screen.getByText('This is a test description')).toBeInTheDocument();
  });

  it('should render prompt content', () => {
    render(<PromptCard prompt={mockPrompt} />);
    expect(
      screen.getByText('You are an assistant. Please {{help}}')
    ).toBeInTheDocument();
  });

  it('should render category badge', () => {
    render(<PromptCard prompt={mockPrompt} />);
    expect(screen.getByText('Productivity')).toBeInTheDocument();
  });

  it('should render all tags', () => {
    render(<PromptCard prompt={mockPrompt} />);
    expect(screen.getByText('test')).toBeInTheDocument();
    expect(screen.getByText('example')).toBeInTheDocument();
  });

  it('should render usage tips', () => {
    render(<PromptCard prompt={mockPrompt} />);
    expect(screen.getByText('Tip one')).toBeInTheDocument();
    expect(screen.getByText('Tip two')).toBeInTheDocument();
  });

  it('should render copy button', () => {
    render(<PromptCard prompt={mockPrompt} />);
    const copyButton = screen.getByRole('button', { name: /copy/i });
    expect(copyButton).toBeInTheDocument();
  });

  it('should copy prompt to clipboard when copy button is clicked', async () => {
    const user = userEvent.setup();

    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn(() => Promise.resolve()),
      },
    });

    render(<PromptCard prompt={mockPrompt} />);

    const copyButton = screen.getByRole('button', { name: /copy/i });
    await user.click(copyButton);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        mockPrompt.prompt
      );
    });
  });

  it('should show "Copied!" feedback after copying', async () => {
    const user = userEvent.setup();

    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn(() => Promise.resolve()),
      },
    });

    render(<PromptCard prompt={mockPrompt} />);

    const copyButton = screen.getByRole('button', { name: /copy/i });
    await user.click(copyButton);

    await waitFor(() => {
      expect(screen.getByText('Copied!')).toBeInTheDocument();
    });
  });

  it('should highlight search terms in title', () => {
    render(<PromptCard prompt={mockPrompt} searchTokens={['test']} />);
    const marks = screen.getAllByText('test');
    const markElement = marks.find((el) => el.tagName === 'MARK');
    expect(markElement).toBeInTheDocument();
  });
});
