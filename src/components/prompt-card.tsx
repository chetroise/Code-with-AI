import Image from "next/image";
import type { Prompt } from "@/types/prompt";
import { formatCategory } from "@/lib/utils";

type PromptCardProps = {
  prompt: Prompt;
};

export function PromptCard({ prompt }: PromptCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all hover:shadow-brand">
      <div className="relative aspect-video overflow-hidden bg-muted-soft">
        <Image
          src={prompt.previewImageUrl}
          alt={prompt.title}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-border-subtle bg-muted-soft px-2.5 py-0.5 text-xs font-medium text-foreground opacity-80">
            {formatCategory(prompt.category)}
          </span>
        </div>

        <h3 className="line-clamp-2 text-lg font-semibold leading-tight tracking-tight text-foreground">
          {prompt.title}
        </h3>

        <p className="line-clamp-3 flex-1 text-sm text-muted">{prompt.description}</p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {prompt.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-md bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary"
            >
              #{tag}
            </span>
          ))}
          {prompt.tags.length > 3 && (
            <span className="inline-flex items-center text-xs text-muted">
              +{prompt.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
