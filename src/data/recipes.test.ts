import { describe, expect, it } from "vitest";
import { moduleLabels, recipes } from "./recipes";

describe("catálogo de receitas", () => {
  it("inclui 10 receitas completas em cada um dos três módulos", () => {
    expect(recipes).toHaveLength(30);
    expect(Object.keys(moduleLabels)).toHaveLength(3);
    for (const recipe of recipes) {
      expect(recipe.title).toBeTruthy();
      expect(recipe.ingredients.length).toBeGreaterThanOrEqual(3);
      expect(recipe.instructions.length).toBeGreaterThan(30);
      expect(recipe.minutes).toBeGreaterThan(0);
      expect(recipe.servings).toBeGreaterThan(0);
      expect(recipe.substitution.length).toBeGreaterThan(10);
      expect(recipe.image).toMatch(/^https:\/\/images\.unsplash\.com\//);
    }
    expect(new Set(recipes.map((recipe) => recipe.id)).size).toBe(30);
  });
});
