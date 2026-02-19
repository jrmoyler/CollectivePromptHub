// ─── Core Domain Types ─────────────────────────────────────────────────────

export interface Prompt {
  id: string;
  title: string;
  content: string;
  category: Category;
  tags: string[];
  author: string;
  model: SupportedModel;
  useCount: number;
  rating: number;
  ratingCount: number;
  createdAt: string;
  updatedAt: string;
  isFeatured: boolean;
  difficulty: Difficulty;
  description: string;
}

export type Category =
  | "Coding"
  | "Writing"
  | "Analysis"
  | "Creative"
  | "Marketing"
  | "Research"
  | "Education"
  | "Business"
  | "Design"
  | "Data Science"
  | "DevOps"
  | "Legal"
  | "Finance"
  | "Healthcare"
  | "General";

export type SupportedModel =
  | "GPT-4"
  | "GPT-3.5"
  | "Claude 3 Opus"
  | "Claude 3 Sonnet"
  | "Claude 3 Haiku"
  | "Gemini Pro"
  | "Gemini Ultra"
  | "Llama 2"
  | "Mistral"
  | "Universal";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced" | "Expert";

export type SortOption =
  | "newest"
  | "oldest"
  | "most-used"
  | "top-rated"
  | "alphabetical";

// ─── API Response Types ────────────────────────────────────────────────────

export interface PromptsPage {
  data: Prompt[];
  nextCursor: string | null;
  total: number;
  hasMore: boolean;
}

export interface PromptsQueryParams {
  cursor?: string;
  limit?: number;
  search?: string;
  category?: Category | "All";
  sort?: SortOption;
  model?: SupportedModel | "All";
  difficulty?: Difficulty | "All";
  tags?: string[];
}

export interface CategoryStats {
  name: Category;
  count: number;
  icon: string;
  color: string;
}

// ─── UI State Types ────────────────────────────────────────────────────────

export interface FilterState {
  search: string;
  category: Category | "All";
  sort: SortOption;
  model: SupportedModel | "All";
  difficulty: Difficulty | "All";
}

export interface FavoritesStore {
  ids: Set<string>;
  addFavorite: (_id: string) => void;
  removeFavorite: (_id: string) => void;
  toggleFavorite: (_id: string) => void;
  isFavorite: (_id: string) => boolean;
  hydrated: boolean;
  setHydrated: () => void;
}
