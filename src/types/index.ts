export type ModuleId = "emagrecimento" | "almocos" | "jantares";
export type MealType = "Café da manhã" | "Almoço" | "Lanche" | "Jantar";
export interface Recipe {
  id: string;
  title: string;
  module: ModuleId;
  image: string;
  ingredients: string[];
  instructions: string;
  minutes: number;
  servings: number;
  substitution: string;
}
export interface ChatMessage { role: "user" | "assistant"; content: string; }
export interface PlayerProgress {
  name: string;
  avatar: string;
  points: number;
  completed: string[];
  discovered: string[];
  favorites: string[];
  favoritePlates: Plate[];
  weeklyMenu: Record<string, Partial<Record<MealType, string>>>;
  history: string[];
}
export interface Plate { meal: string; foods: string[]; }
