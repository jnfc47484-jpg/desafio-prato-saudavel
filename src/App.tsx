import { useState } from "react";
import { Apple, Award, BookOpen, ChefHat, CircleUserRound, ClipboardList, Home, Menu, MessageCircle, Settings, Sparkles, Utensils, X } from "lucide-react";
import { useProgress } from "./hooks/useProgress";
import type { Recipe } from "./types";
import {
  AdminPage, EbookPage, HomePage, NutriBotPage, PlatePage, PlannerPage, ProgressPage, RecipeModal, RecipesPage,
} from "./pages/Pages";

const navigation = [
  { id: "inicio", label: "Início", icon: Home, section: "SUA JORNADA" },
  { id: "receitas", label: "Receitas", icon: BookOpen },
  { id: "pratos", label: "Monte seu prato", icon: ChefHat },
  { id: "cardapio", label: "Cardápio semanal", icon: ClipboardList, section: "EXPLORAR" },
  { id: "nutribot", label: "NutriBot", icon: MessageCircle },
  { id: "ebook", label: "Conheça o e-book", icon: Apple, section: "CONHEÇA" },
  { id: "progresso", label: "Meu progresso", icon: Award },
];

export default function App() {
  const [progress, setProgress] = useProgress();
  const [page, setPage] = useState("inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const navigate = (id: string) => { setPage(id); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const toggleFavorite = (id: string) => setProgress((p) => ({
    ...p, favorites: p.favorites.includes(id) ? p.favorites.filter((x) => x !== id) : [...p.favorites, id],
  }));
  const complete = (action: string, label: string, points: number) => setProgress((p) => {
    if (p.completed.includes(action)) return p;
    const completed = [...p.completed, action];
    const newBadge = completed.length >= 7 && !p.completed.includes("seven-challenges");
    const finalCompleted = newBadge ? [...completed, "seven-challenges"] : completed;
    return {
      ...p, completed: finalCompleted, points: p.points + points,
      history: [`${label} · +${points} pontos`, ...p.history].slice(0, 20),
    };
  });
  const updateProfile = (name: string, avatar: string) => {
    if (!name.trim()) return;
    setProgress((p) => ({ ...p, name: name.trim(), avatar }));
  };
  const savePlate = (meal: string, foods: string[]) => setProgress((p) => {
    const duplicate = p.favoritePlates.some((plate) => plate.meal === meal && [...plate.foods].sort().join("|") === [...foods].sort().join("|"));
    return duplicate ? p : { ...p, favoritePlates: [...p.favoritePlates, { meal, foods }] };
  });
  const saveMenu = (weeklyMenu: typeof progress.weeklyMenu) => setProgress((p) => ({ ...p, weeklyMenu }));

  const currentPage = () => {
    switch (page) {
      case "receitas": return <RecipesPage progress={progress} onToggleFavorite={toggleFavorite} onOpenRecipe={setRecipe} />;
      case "pratos": return <PlatePage progress={progress} onSavePlate={savePlate} onComplete={complete} />;
      case "cardapio": return <PlannerPage progress={progress} onSaveMenu={saveMenu} onComplete={complete} />;
      case "nutribot": return <NutriBotPage />;
      case "ebook": return <EbookPage />;
      case "progresso": return <ProgressPage progress={progress} onUpdateProfile={updateProfile} />;
      case "admin": return <AdminPage />;
      default: return <HomePage progress={progress} onNavigate={navigate} onOpenRecipe={setRecipe} onToggleFavorite={toggleFavorite} />;
    }
  };

  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
      <a className="brand" href="#" onClick={(e) => { e.preventDefault(); navigate("inicio"); }}><span className="brand-logo"><Utensils size={22} /><i>✦</i></span><span><strong>prato</strong><b>saudável</b></span></a>
      <div className="side-profile"><span className="side-avatar">{progress.avatar}</span><div><strong>{progress.name}</strong><small>Exploradora · nível {Math.floor(progress.points / 100) + 1}</small></div><button aria-label="Abrir perfil" onClick={() => navigate("progresso")}><CircleUserRound size={17} /></button></div>
      <nav className="side-nav" aria-label="Navegação principal">{navigation.map((item) => {
        const Icon = item.icon;
        return <div key={item.id}>{item.section && <span className="nav-section">{item.section}</span>}<button className={`nav-link ${page === item.id ? "active" : ""}`} onClick={() => navigate(item.id)}><Icon size={18} /><span>{item.label}</span>{item.id === "nutribot" && <span className="nav-dot" />}</button></div>;
      })}</nav>
      <div className="sidebar-bottom"><div className="side-promo"><div><Sparkles size={16} /><span>Aprender pode ser leve.</span></div><p>Descubra novas ideias para o seu dia a dia.</p><button onClick={() => navigate("ebook")}>Ver o e-book <span>↗</span></button></div>
        <button className={`nav-link admin-link ${page === "admin" ? "active" : ""}`} onClick={() => navigate("admin")}><Settings size={17} /><span>Administração</span></button>
        <small className="sidebar-foot">DESAFIO PRATO SAUDÁVEL · 2026</small></div>
    </aside>
    {menuOpen && <button className="mobile-backdrop" aria-label="Fechar menu" onClick={() => setMenuOpen(false)} />}
    <main className="main-area"><header className="topbar"><button className="mobile-menu" aria-label="Abrir menu" onClick={() => setMenuOpen((o) => !o)}>{menuOpen ? <X /> : <Menu />}</button><div className="breadcrumb"><span>Desafio Prato Saudável</span><b>/</b><strong>{navigation.find((n) => n.id === page)?.label ?? "Administração"}</strong></div><button className="topbar-points" onClick={() => navigate("progresso")}><span>✦</span> {progress.points} <small>pontos</small></button></header>
      {currentPage()}
      <footer className="app-footer"><span>DESAFIO PRATO SAUDÁVEL</span><span>Informação educativa; não substitui orientação profissional.</span><button onClick={() => navigate("admin")}>Administração</button></footer>
    </main>
    {recipe && <RecipeModal recipe={recipe} favorite={progress.favorites.includes(recipe.id)} onClose={() => setRecipe(null)} onFavorite={() => toggleFavorite(recipe.id)} onDiscover={() => {
      complete(`recipe:${recipe.id}`, `Receita explorada: ${recipe.title}`, 5);
      complete("first-recipe", "Primeira receita descoberta", 20);
      complete(`daily:${new Date().toISOString().slice(0, 10)}:recipe`, "Missão diária: descobrir uma receita", 10);
      setRecipe(null);
    }} />}
  </div>;
}
