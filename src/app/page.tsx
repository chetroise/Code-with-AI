import promptsData from "@/data/prompts.json";
import type { PromptCollection } from "@/types/prompt";
import { PromptCard } from "@/components/prompt-card";

const data = promptsData as PromptCollection;

export default function Home() {
  return (
    <>
      <section className="flex flex-col items-center gap-6 py-8 text-center">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Discover Inspiring AI Prompts
        </h1>
        <p className="max-w-2xl text-base text-muted md:text-lg">
          Explore our curated collection of prompts designed to help you unlock creativity, boost
          productivity, and accomplish your goals with AI assistance.
        </p>
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured Prompts</h2>
          <span className="text-sm text-muted">{data.prompts.length} prompts available</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.prompts.map((prompt) => (
            <PromptCard key={prompt.title} prompt={prompt} />
          ))}
        </div>
      </section>
    </>
  );
}
