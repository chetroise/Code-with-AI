import type { Category, Prompt } from '../types/prompt';

export const prompts: Prompt[] = [
  {
    id: 'daily-standup-synthesizer',
    title: 'Daily Stand-up Synthesizer',
    description:
      'Condense asynchronous project updates into a conversational stand-up summary that highlights blockers and momentum.',
    prompt:
      'You are an engineering team lead. Summarize the following bullet-list updates into a concise stand-up report with clear owners, blockers, and momentum indicators: {{updates}}',
    usageTips: [
      'Replace {{updates}} with bullet points or raw notes from your team.',
      'Ask the assistant to expand on blockers for more context.',
      'Pair this with an automated cron job to run every morning.',
    ],
    tags: ['team-management', 'productivity', 'async'],
    category: 'Productivity',
    createdAt: '2024-02-14',
  },
  {
    id: 'design-sprint-brief',
    title: 'Design Sprint Brief Generator',
    description:
      'Transform problem statements into an actionable design sprint brief with goals, guardrails, and success metrics.',
    prompt:
      'You are a Design Sprint facilitator. Craft a sprint brief based on the following opportunity area. Include sprint goals, user personas, guardrails, success metrics, and prototype checkpoints. Opportunity area: {{opportunity}}',
    usageTips: [
      'Use real customer quotes inside the opportunity area for richer context.',
      'Follow up by asking for Lightning Demo inspirations tailored to the sprint goals.',
      'Swap guardrails for anti-goals when presenting to leadership.',
    ],
    tags: ['ux', 'innovation', 'workshop'],
    category: 'Design',
    createdAt: '2023-12-01',
  },
  {
    id: 'growth-campaign-angles',
    title: 'Growth Campaign Angle Finder',
    description:
      'Brainstorm differentiated campaign angles grounded in customer outcomes and positioning pillars.',
    prompt:
      'Act as a growth marketer for {{product}}. Propose five campaign angles mapped to customer pains, expected outcomes, and proof points. Include a suggested hero message for each angle.',
    usageTips: [
      'Swap the number of campaign angles to match your channel plan.',
      'Ask for a second pass focused exclusively on activation or retention.',
    ],
    tags: ['marketing', 'copywriting', 'growth'],
    category: 'Marketing',
    createdAt: '2024-01-22',
  },
  {
    id: 'refactor-gameplan',
    title: 'Refactor Gameplan Coach',
    description:
      'Outline an iterative refactor plan that reduces risk while improving code clarity and performance.',
    prompt:
      'You are a staff engineer mentoring a team. Given the following legacy module description, propose a phased refactor plan. Highlight quick wins, risky areas, tests to add, and metrics to watch. Module context: {{moduleContext}}',
    usageTips: [
      'Encourage the model to reference specific files or layers when possible.',
      'Follow up by asking for a communication plan for stakeholders.',
    ],
    tags: ['refactoring', 'architecture', 'mentorship'],
    category: 'Engineering',
    createdAt: '2024-03-05',
  },
  {
    id: 'learning-path-curator',
    title: 'Learning Path Curator',
    description:
      'Compose a pragmatic learning path for a new skill, balancing theory, practice, and reflection prompts.',
    prompt:
      'You are a senior mentor. Build a four-week learning path for the following skill, balancing theory, practice, and reflection prompts. Skill focus: {{skill}}',
    usageTips: [
      'Tweak the timeline to match the learner’s availability.',
      'Ask for supplemental resources that fit different learning styles.',
    ],
    tags: ['education', 'mentorship', 'career-growth'],
    category: 'Learning',
    createdAt: '2023-11-18',
  },
  {
    id: 'research-synthesis-notes',
    title: 'Research Debrief Synthesizer',
    description:
      'Turn messy interview notes into a well-structured research debrief with themes, quotes, and open questions.',
    prompt:
      'You are a user researcher. Synthesize the following interview notes into a debrief with key themes, representative quotes, user needs, and open questions. Interview notes: {{notes}}',
    usageTips: [
      'Paste raw notes or transcripts, the model will clean formatting.',
      'Ask for a stakeholder-ready abstract after the initial synthesis.',
    ],
    tags: ['research', 'insights', 'customer-voice'],
    category: 'Research',
    createdAt: '2024-02-02',
  },
  {
    id: 'postmortem-facilitator',
    title: 'Incident Postmortem Facilitator',
    description:
      'Guide a blameless postmortem with root cause analysis, lessons learned, and follow-up actions.',
    prompt:
      'Serve as an SRE facilitator. From the incident timeline below, produce a blameless postmortem draft including root causes, contributing factors, impact summary, and action items with owners. Incident timeline: {{timeline}}',
    usageTips: [
      'Provide timestamps to help the model build an accurate sequence.',
      'Request a customer comms summary tailored to status page updates.',
    ],
    tags: ['sre', 'incident-response', 'operations'],
    category: 'Engineering',
    createdAt: '2024-03-11',
  },
  {
    id: 'knowledge-base-uplift',
    title: 'Knowledge Base Uplift Editor',
    description:
      'Refresh stale help-center articles with updated workflow steps, visuals, and call-to-action prompts.',
    prompt:
      'Act as a technical writer. Rewrite the following knowledge base article to improve scannability, update workflows, and add proactive CTA prompts. Provide a before-and-after change log. Article content: {{article}}',
    usageTips: [
      'Attach screenshots or Loom links to receive visual suggestions.',
      'Request a localized version for priority regions.',
    ],
    tags: ['documentation', 'support', 'customer-success'],
    category: 'Productivity',
    createdAt: '2023-10-05',
  },
];

export const getCategories = (items: Prompt[]): Category[] =>
  Array.from(new Set(items.map((item) => item.category))).sort();

export const getTags = (items: Prompt[]): string[] =>
  Array.from(new Set(items.flatMap((item) => item.tags))).sort((a, b) =>
    a.localeCompare(b)
  );
