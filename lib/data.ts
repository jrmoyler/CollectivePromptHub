import type {
  Prompt,
  Category,
  SupportedModel,
  Difficulty,
  PromptsQueryParams,
  PromptsPage,
  CategoryStats,
} from "./types";

// ─── Seed Data ─────────────────────────────────────────────────────────────

const CATEGORIES: Category[] = [
  "Coding",
  "Writing",
  "Analysis",
  "Creative",
  "Marketing",
  "Research",
  "Education",
  "Business",
  "Design",
  "Data Science",
  "DevOps",
  "Legal",
  "Finance",
  "Healthcare",
  "General",
];

const MODELS: SupportedModel[] = [
  "GPT-4",
  "GPT-3.5",
  "Claude 3 Opus",
  "Claude 3 Sonnet",
  "Claude 3 Haiku",
  "Gemini Pro",
  "Gemini Ultra",
  "Llama 2",
  "Mistral",
  "Universal",
];

const DIFFICULTIES: Difficulty[] = [
  "Beginner",
  "Intermediate",
  "Advanced",
  "Expert",
];

const AUTHORS = [
  "alex_dev",
  "sarah_ml",
  "code_ninja",
  "prompt_wizard",
  "ai_researcher",
  "tech_writer",
  "data_guru",
  "devops_pro",
  "ux_designer",
  "business_analyst",
  "legal_eagle",
  "finance_expert",
  "edu_innovator",
  "health_ai",
  "creative_mind",
];

const TAG_POOL: Record<Category, string[]> = {
  Coding: [
    "typescript",
    "react",
    "python",
    "debugging",
    "refactoring",
    "api",
    "testing",
    "algorithms",
    "architecture",
    "optimization",
  ],
  Writing: [
    "blog",
    "seo",
    "copywriting",
    "technical-writing",
    "storytelling",
    "editing",
    "tone",
    "audience",
    "structure",
    "engagement",
  ],
  Analysis: [
    "data-analysis",
    "competitive",
    "market-research",
    "sentiment",
    "insights",
    "reporting",
    "metrics",
    "kpis",
    "trends",
    "forecasting",
  ],
  Creative: [
    "fiction",
    "brainstorming",
    "world-building",
    "characters",
    "dialogue",
    "poetry",
    "screenplay",
    "game-design",
    "art-direction",
    "ideation",
  ],
  Marketing: [
    "email",
    "social-media",
    "ads",
    "brand-voice",
    "campaigns",
    "conversion",
    "content-strategy",
    "growth",
    "funnel",
    "retention",
  ],
  Research: [
    "literature-review",
    "citations",
    "methodology",
    "hypothesis",
    "survey",
    "interviews",
    "synthesis",
    "academic",
    "fact-checking",
    "documentation",
  ],
  Education: [
    "lesson-plan",
    "quiz",
    "curriculum",
    "differentiation",
    "assessment",
    "feedback",
    "engagement",
    "learning-objectives",
    "rubric",
    "inclusion",
  ],
  Business: [
    "strategy",
    "pitch",
    "operations",
    "management",
    "productivity",
    "stakeholders",
    "roadmap",
    "okrs",
    "hiring",
    "performance",
  ],
  Design: [
    "ux",
    "ui",
    "color-theory",
    "typography",
    "wireframe",
    "prototype",
    "accessibility",
    "design-system",
    "user-research",
    "iteration",
  ],
  "Data Science": [
    "ml",
    "nlp",
    "visualization",
    "feature-engineering",
    "model-evaluation",
    "statistics",
    "pandas",
    "sql",
    "deep-learning",
    "etl",
  ],
  DevOps: [
    "ci-cd",
    "docker",
    "kubernetes",
    "monitoring",
    "automation",
    "infrastructure",
    "security",
    "scaling",
    "deployment",
    "logging",
  ],
  Legal: [
    "contracts",
    "compliance",
    "privacy",
    "ip",
    "terms-of-service",
    "gdpr",
    "litigation",
    "due-diligence",
    "regulation",
    "policy",
  ],
  Finance: [
    "budgeting",
    "investment",
    "valuation",
    "forecasting",
    "risk",
    "reporting",
    "tax",
    "crypto",
    "portfolio",
    "accounting",
  ],
  Healthcare: [
    "clinical",
    "patient-education",
    "diagnosis",
    "research",
    "protocol",
    "documentation",
    "wellness",
    "mental-health",
    "nutrition",
    "telemedicine",
  ],
  General: [
    "productivity",
    "summarization",
    "translation",
    "q-and-a",
    "planning",
    "brainstorming",
    "email",
    "communication",
    "organization",
    "problem-solving",
  ],
};

const PROMPT_TEMPLATES: Record<
  Category,
  Array<{ title: string; content: string; description: string }>
> = {
  Coding: [
    {
      title: "TypeScript Interface Generator",
      content:
        "Generate a comprehensive TypeScript interface for {{entity}} with proper JSDoc comments, strict types, optional fields marked with '?', and include utility types where appropriate. Include at least 3 variant types (partial, required, create DTO).",
      description:
        "Generates fully-typed TypeScript interfaces with documentation",
    },
    {
      title: "Code Review Assistant",
      content:
        "Review the following {{language}} code for: 1) Security vulnerabilities (OWASP Top 10), 2) Performance bottlenecks, 3) Code smells and anti-patterns, 4) Missing error handling, 5) Test coverage gaps. Format output as a structured report with severity ratings.\n\nCode:\n```\n{{code}}\n```",
      description: "Systematic code review covering security and performance",
    },
    {
      title: "Algorithm Explainer",
      content:
        "Explain the {{algorithm}} algorithm step-by-step. Include: time/space complexity with Big-O analysis, a visual walkthrough with a concrete example, pseudocode, then a clean {{language}} implementation with inline comments.",
      description: "Deep-dive algorithm explanation with complexity analysis",
    },
    {
      title: "API Endpoint Designer",
      content:
        "Design RESTful API endpoints for a {{resource}} resource. Include: OpenAPI 3.0 schema, all CRUD operations, proper HTTP status codes, request/response examples, authentication requirements, and rate limiting headers.",
      description: "Complete REST API design following OpenAPI spec",
    },
    {
      title: "Debugging Detective",
      content:
        "I have a bug in my {{language}} code. Symptoms: {{symptoms}}. Here's the code:\n\n```{{language}}\n{{code}}\n```\n\nAnalyze the bug, explain root cause, provide a fix, and suggest how to prevent similar bugs in the future. Add relevant unit tests.",
      description: "Root cause analysis with fix and prevention strategy",
    },
  ],
  Writing: [
    {
      title: "Technical Blog Post Architect",
      content:
        'Write a comprehensive technical blog post about {{topic}} for a {{audience}} audience. Structure: engaging hook, problem statement, solution walkthrough with code examples, gotchas, performance considerations, and a concise conclusion. Target: 1500-2000 words. Tone: {{tone}}. Include an SEO-optimized title and meta description.',
      description: "Full technical article with SEO optimization",
    },
    {
      title: "Newsletter Section Writer",
      content:
        "Write a {{section_type}} section for a weekly newsletter on {{topic}}. Include: attention-grabbing headline, 2-3 concise paragraphs, 1 key takeaway callout, and a CTA. Keep it scannable with subheadings. Word limit: 300 words.",
      description: "Engaging newsletter section with clear CTA",
    },
    {
      title: "Documentation Rewriter",
      content:
        "Rewrite the following technical documentation to be clearer, more concise, and beginner-friendly while preserving all technical accuracy. Add examples where absent. Improve headings and use active voice.\n\nOriginal:\n{{documentation}}",
      description: "Transforms dense docs into accessible content",
    },
  ],
  Analysis: [
    {
      title: "Competitive Analysis Framework",
      content:
        "Perform a competitive analysis for {{company}} in the {{industry}} space. Cover: market positioning, feature comparison matrix, pricing strategy, strengths/weaknesses, target audience overlap, and strategic opportunities. Format as an executive summary with supporting tables.",
      description: "Structured competitive intelligence report",
    },
    {
      title: "Data Interpretation Specialist",
      content:
        "Analyze the following dataset/metrics and provide: key trends, anomalies, statistical significance where applicable, actionable insights ranked by impact, and recommended next steps. Context: {{context}}\n\nData:\n{{data}}",
      description: "Actionable insights from raw data",
    },
  ],
  Creative: [
    {
      title: "World Builder",
      content:
        "Create a detailed world for a {{genre}} story set in {{setting}}. Include: geography and climate, political systems, culture and religion, technology/magic system (if applicable), history (last 200 years), economy, and 3 distinct factions with conflicting goals. Make internal logic consistent.",
      description: "Complete fictional world with consistent internal logic",
    },
    {
      title: "Character Arc Designer",
      content:
        "Design a compelling character arc for {{character_type}} in a {{genre}} story. Include: starting flaw/wound, external goal, internal need, midpoint shift, darkest moment, transformation, and final state. Provide 3 pivotal scene ideas that illustrate each stage.",
      description: "Multi-stage character transformation blueprint",
    },
  ],
  Marketing: [
    {
      title: "Email Campaign Sequence",
      content:
        "Write a 5-email nurture sequence for {{product}} targeting {{persona}}. Each email needs: subject line (+ A/B variant), preview text, personalized opening, value-driven body, objection handling, and a single CTA. Maintain a {{tone}} tone throughout.",
      description: "Complete automated email nurture flow",
    },
    {
      title: "Ad Copy Multiplier",
      content:
        "Generate 10 unique ad copy variations for {{product}} with USP: {{usp}}. Include variations for: awareness, consideration, and conversion stages. Provide Facebook, Google, and LinkedIn formats. Highlight different benefits in each variant.",
      description: "Multi-platform ad copy with stage targeting",
    },
  ],
  Research: [
    {
      title: "Literature Review Synthesizer",
      content:
        "Synthesize the current academic consensus on {{topic}}. Cover: major theoretical frameworks, seminal studies (with findings), ongoing debates, methodological trends, gaps in current research, and future directions. Format for academic submission with proper citation placeholders.",
      description: "Structured academic literature synthesis",
    },
    {
      title: "Research Question Refiner",
      content:
        "My initial research question is: {{rough_question}}. Help me refine it to be: specific and measurable, feasible within {{constraints}}, original, and academically rigorous. Provide 3 refined variants with the main difference explained, plus suggested methodology for each.",
      description: "Transforms vague questions into researchable hypotheses",
    },
  ],
  Education: [
    {
      title: "Lesson Plan Generator",
      content:
        "Create a detailed lesson plan for teaching {{topic}} to {{grade_level}} students. Include: learning objectives (Bloom's taxonomy levels), warm-up activity (5 min), direct instruction (15 min), guided practice (10 min), independent practice (10 min), assessment, differentiation strategies for 3 learner levels, and materials list.",
      description: "Complete standards-aligned lesson plan",
    },
    {
      title: "Socratic Question Bank",
      content:
        "Generate a bank of 20 Socratic questions for a discussion on {{topic}} appropriate for {{level}} learners. Organize by: recall (4), understanding (4), application (4), analysis (4), synthesis (4), and evaluation (4). Each question should promote critical thinking and have no single correct answer.",
      description: "Bloom's taxonomy-aligned discussion questions",
    },
  ],
  Business: [
    {
      title: "Business Proposal Writer",
      content:
        "Write a professional business proposal for {{project}} addressed to {{stakeholder}}. Include: executive summary, problem statement, proposed solution, implementation timeline with milestones, resource requirements, ROI projection, risk mitigation, and a clear call to action. Tone: {{tone}}.",
      description: "Stakeholder-ready business proposal with ROI focus",
    },
    {
      title: "OKR Framework Builder",
      content:
        "Design a quarterly OKR framework for a {{team_type}} team with the overarching goal of {{goal}}. Create 3 Objectives, each with 3-5 Key Results. Ensure KRs are: specific, measurable, time-bound, and ambitious yet achievable. Include leading and lagging indicators.",
      description: "Measurable quarterly OKR structure",
    },
  ],
  Design: [
    {
      title: "Design System Spec Writer",
      content:
        "Create a design system specification for {{product_type}}. Include: color palette with semantic naming (primary, secondary, feedback states), typography scale with use cases, spacing system, component inventory with states, accessibility requirements (WCAG 2.1 AA), and motion/animation guidelines.",
      description: "Complete design system documentation",
    },
    {
      title: "UX Audit Checklist",
      content:
        "Conduct a UX audit of a {{product_type}} with {{user_flow}} as the primary flow. Evaluate: information architecture, navigation clarity, form usability, error states, loading states, empty states, mobile responsiveness, accessibility, and cognitive load. Provide severity ratings and prioritized recommendations.",
      description: "Systematic UX audit with prioritized recommendations",
    },
  ],
  "Data Science": [
    {
      title: "ML Pipeline Architect",
      content:
        "Design a production ML pipeline for {{use_case}}. Cover: data ingestion strategy, feature engineering (with code examples in Python/pandas), model selection rationale, training/evaluation framework, deployment approach (REST API vs batch), monitoring plan, and retraining triggers. Include common pitfalls.",
      description: "End-to-end production ML pipeline design",
    },
    {
      title: "EDA Report Generator",
      content:
        "Generate a structured exploratory data analysis plan for a {{dataset_type}} dataset with {{target_variable}} as the target. Include: distribution analysis, correlation matrix interpretation, handling missing values strategy, outlier detection methods, feature importance ranking, and visualization recommendations.",
      description: "Systematic EDA methodology for any dataset",
    },
  ],
  DevOps: [
    {
      title: "CI/CD Pipeline Designer",
      content:
        "Design a CI/CD pipeline for a {{stack}} application deployed to {{platform}}. Include: trigger conditions, build stage (with caching strategy), test stages (unit, integration, e2e), security scanning (SAST/DAST), staging deployment, smoke tests, production deployment with blue-green strategy, and rollback procedure.",
      description: "Production-ready CI/CD with zero-downtime deployment",
    },
    {
      title: "Incident Runbook Generator",
      content:
        "Create an incident response runbook for {{service}} experiencing {{incident_type}}. Include: severity classification matrix, initial triage steps, diagnostic commands with expected outputs, common root causes with fixes, escalation paths, communication templates, and post-incident review template.",
      description: "Structured incident response playbook",
    },
  ],
  Legal: [
    {
      title: "Contract Clause Analyzer",
      content:
        "Analyze the following contract clause for: potential risks, ambiguous language, missing protections, industry-standard deviations, and recommended modifications. Provide a risk rating (Low/Medium/High) and a rewritten version of the clause if modifications are warranted.\n\nClause:\n{{clause}}",
      description: "Risk-rated contract clause analysis with rewrites",
    },
    {
      title: "Privacy Policy Section Drafter",
      content:
        "Draft a GDPR and CCPA-compliant {{section}} section for a {{company_type}} privacy policy. Include all required disclosures, user rights language, data retention periods, third-party sharing conditions, and contact information placeholders. Use plain language while maintaining legal sufficiency.",
      description: "Compliant privacy policy section in plain language",
    },
  ],
  Finance: [
    {
      title: "Financial Model Assumptions Generator",
      content:
        "Generate a comprehensive set of financial model assumptions for a {{business_type}} startup in Year 1-3. Include: revenue drivers and pricing assumptions, COGS breakdown, headcount plan with loaded costs, key operating expenses, growth rate justifications, and sensitivity analysis variables. Flag high-uncertainty assumptions.",
      description: "Three-year financial model assumption framework",
    },
    {
      title: "Investment Memo Writer",
      content:
        "Write a concise investment memo for {{company}} raising {{round}} funding. Include: executive summary, problem/solution, market size (TAM/SAM/SOM), business model, traction metrics, competitive moat, team highlights, use of funds, and key risks with mitigations. Audience: VC/angel investors.",
      description: "Investor-grade funding memo",
    },
  ],
  Healthcare: [
    {
      title: "Patient Education Material Creator",
      content:
        "Create patient education materials about {{condition}} for {{patient_demographic}}. Include: plain-language explanation (6th grade reading level), symptom recognition, treatment options overview, when to seek emergency care, lifestyle modifications, medication overview (without specific dosing), and questions to ask your doctor. Ensure health literacy compliance.",
      description: "Accessible, health-literate patient education",
    },
    {
      title: "Clinical Protocol Summarizer",
      content:
        "Summarize the key points of the following clinical protocol for quick reference by {{provider_type}}. Create: one-page quick reference card, key decision points flowchart description, common pitfalls to avoid, and patient selection criteria in plain language.\n\nProtocol:\n{{protocol}}",
      description: "Clinician-friendly protocol quick reference",
    },
  ],
  General: [
    {
      title: "Meeting Summarizer & Action Extractor",
      content:
        "Summarize the following meeting transcript. Extract: key decisions made, action items (owner + deadline), open questions/blockers, and topics deferred. Format as a structured summary email ready to send. Highlight any conflicting commitments.\n\nTranscript:\n{{transcript}}",
      description: "Structured meeting debrief with clear action items",
    },
    {
      title: "Problem Reframer",
      content:
        "I'm facing this problem: {{problem}}. Help me see it from 5 completely different angles by applying: 1) First principles thinking, 2) Inversion (solve the opposite), 3) A different industry's lens (specify which), 4) A 10-year time horizon perspective, 5) The constraints-as-features approach. For each, provide one actionable insight.",
      description: "Multi-framework problem reframing for novel solutions",
    },
  ],
};

// ─── Deterministic Pseudo-Random Generator ────────────────────────────────

function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function pickFromArray<T>(arr: T[], seed: number): T {
  return arr[Math.floor(seededRandom(seed) * arr.length)];
}

function pickTags(category: Category, seed: number, count: number): string[] {
  const pool = TAG_POOL[category];
  const tags: string[] = [];
  for (let i = 0; i < count; i++) {
    const tag = pickFromArray(pool, seed + i * 31);
    if (!tags.includes(tag)) tags.push(tag);
  }
  return tags;
}

// ─── Prompt Database (Generated at Module Load) ───────────────────────────

function generatePrompts(count: number): Prompt[] {
  const prompts: Prompt[] = [];

  for (let i = 0; i < count; i++) {
    const category = pickFromArray(CATEGORIES, i * 7);
    const templates = PROMPT_TEMPLATES[category];
    const templateBase = templates[Math.floor(seededRandom(i * 13) * templates.length)];

    const variantIndex = Math.floor(seededRandom(i * 17) * 3);
    const variantSuffix =
      variantIndex === 0
        ? ""
        : variantIndex === 1
          ? " — Advanced"
          : " — Quick Version";

    const createdDaysAgo = Math.floor(seededRandom(i * 11) * 730);
    const updatedDaysAgo = Math.floor(seededRandom(i * 23) * createdDaysAgo || 1);
    const createdAt = new Date(
      Date.now() - createdDaysAgo * 86400000
    ).toISOString();
    const updatedAt = new Date(
      Date.now() - updatedDaysAgo * 86400000
    ).toISOString();

    const ratingBase = 3 + seededRandom(i * 19) * 2;
    const rating = Math.round(ratingBase * 10) / 10;

    prompts.push({
      id: `prompt_${String(i + 1).padStart(5, "0")}`,
      title: `${templateBase.title}${variantSuffix}`,
      content: templateBase.content,
      description: templateBase.description,
      category,
      tags: pickTags(category, i * 3, 3 + Math.floor(seededRandom(i * 5) * 3)),
      author: pickFromArray(AUTHORS, i * 29),
      model: pickFromArray(MODELS, i * 41),
      useCount: Math.floor(seededRandom(i * 43) * 10000),
      rating,
      ratingCount: Math.floor(seededRandom(i * 37) * 500) + 1,
      createdAt,
      updatedAt,
      isFeatured: seededRandom(i * 53) > 0.95,
      difficulty: pickFromArray(DIFFICULTIES, i * 61),
    });
  }

  return prompts;
}

// Generate once at module load — O(n) one-time cost, then all ops are O(log n) or O(1)
const ALL_PROMPTS: Prompt[] = generatePrompts(5200);

// ─── Query Engine ──────────────────────────────────────────────────────────

export function queryPrompts(params: PromptsQueryParams): PromptsPage {
  const {
    cursor,
    limit = 20,
    search = "",
    category = "All",
    sort = "newest",
    model = "All",
    difficulty = "All",
  } = params;

  let filtered = ALL_PROMPTS;

  // Filter by category
  if (category !== "All") {
    filtered = filtered.filter((p) => p.category === category);
  }

  // Filter by model
  if (model !== "All") {
    filtered = filtered.filter((p) => p.model === model || p.model === "Universal");
  }

  // Filter by difficulty
  if (difficulty !== "All") {
    filtered = filtered.filter((p) => p.difficulty === difficulty);
  }

  // Full-text search (title, description, tags)
  if (search.trim()) {
    const q = search.toLowerCase().trim();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)) ||
        p.author.toLowerCase().includes(q)
    );
  }

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "oldest":
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case "most-used":
        return b.useCount - a.useCount;
      case "top-rated":
        return b.rating - a.rating;
      case "alphabetical":
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  const total = sorted.length;

  // Cursor-based pagination
  let startIndex = 0;
  if (cursor) {
    const idx = sorted.findIndex((p) => p.id === cursor);
    startIndex = idx === -1 ? 0 : idx + 1;
  }

  const page = sorted.slice(startIndex, startIndex + limit);
  const lastItem = page[page.length - 1];
  const nextCursor =
    startIndex + limit < total && lastItem ? lastItem.id : null;

  return {
    data: page,
    nextCursor,
    total,
    hasMore: nextCursor !== null,
  };
}

export function getPromptById(id: string): Prompt | null {
  return ALL_PROMPTS.find((p) => p.id === id) ?? null;
}

export function getCategoryStats(): CategoryStats[] {
  const CATEGORY_META: Record<
    Category,
    { icon: string; color: string }
  > = {
    Coding: { icon: "💻", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
    Writing: { icon: "✍️", color: "bg-purple-500/10 text-purple-400 border-purple-500/20" },
    Analysis: { icon: "📊", color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
    Creative: { icon: "🎨", color: "bg-pink-500/10 text-pink-400 border-pink-500/20" },
    Marketing: { icon: "📢", color: "bg-orange-500/10 text-orange-400 border-orange-500/20" },
    Research: { icon: "🔬", color: "bg-green-500/10 text-green-400 border-green-500/20" },
    Education: { icon: "🎓", color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" },
    Business: { icon: "💼", color: "bg-slate-500/10 text-slate-400 border-slate-500/20" },
    Design: { icon: "🖌️", color: "bg-rose-500/10 text-rose-400 border-rose-500/20" },
    "Data Science": { icon: "🤖", color: "bg-violet-500/10 text-violet-400 border-violet-500/20" },
    DevOps: { icon: "⚙️", color: "bg-teal-500/10 text-teal-400 border-teal-500/20" },
    Legal: { icon: "⚖️", color: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
    Finance: { icon: "💰", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
    Healthcare: { icon: "🏥", color: "bg-red-500/10 text-red-400 border-red-500/20" },
    General: { icon: "✨", color: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" },
  };

  const counts = new Map<Category, number>();
  for (const p of ALL_PROMPTS) {
    counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  }

  return CATEGORIES.map((name) => ({
    name,
    count: counts.get(name) ?? 0,
    ...CATEGORY_META[name],
  })).sort((a, b) => b.count - a.count);
}

export function getFeaturedPrompts(limit = 6): Prompt[] {
  return ALL_PROMPTS.filter((p) => p.isFeatured).slice(0, limit);
}

export { ALL_PROMPTS };
