import { Clock3, Heart, Users } from "lucide-react";
import type { Recipe } from "../types";

export function RecipeCard({ recipe, favorite, onFavorite, onOpen }: {
  recipe: Recipe; favorite: boolean; onFavorite: () => void; onOpen: () => void;
}) {
  return <article className="recipe-card">
    <button className="recipe-photo" onClick={onOpen} aria-label={`Ver receita ${recipe.title}`}>
      <img src={recipe.image} alt={recipe.title} loading="lazy" />
      <span className="photo-tag">{recipe.minutes} min</span>
    </button>
    <div className="recipe-card-body">
      <div className="recipe-card-title"><h3>{recipe.title}</h3>
        <button className={`icon-button ${favorite ? "is-favorite" : ""}`} onClick={onFavorite} aria-label={favorite ? "Remover dos favoritos" : "Favoritar receita"}>
          <Heart size={18} fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="recipe-meta"><span><Clock3 size={14} /> {recipe.minutes} min</span><span><Users size={14} /> {recipe.servings} porção(ões)</span></div>
      <button className="text-button" onClick={onOpen}>Ver receita <span>→</span></button>
    </div>
  </article>;
}
