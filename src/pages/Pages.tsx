import { useState } from "react";
import type { ReactNode } from "react";
import { ArrowRight, Award, Check, ChevronDown, CircleHelp, Clock3, ExternalLink, Heart, Leaf, Send, Sparkles, Utensils, X } from "lucide-react";
import { recipes, moduleLabels } from "../data/recipes";
import { sendChat } from "../services/chat";
import type { ChatMessage, MealType, ModuleId, PlayerProgress, Recipe } from "../types";
import { RecipeCard } from "../components/RecipeCard";

const modules: { id: ModuleId; number: string; title: string; description: string; color: string }[] = [
  { id: "emagrecimento", number: "01", title: "Receitas saudáveis", description: "Ideias práticas para variar o dia a dia.", color: "mint" },
  { id: "almocos", number: "02", title: "Almoços econômicos", description: "Refeições caseiras com ingredientes acessíveis.", color: "peach" },
  { id: "jantares", number: "03", title: "Jantares práticos", description: "Opções saborosas para fechar o dia.", color: "lavender" },
];
const foodGroups: Record<string, string[]> = {
  Proteínas: ["Frango", "Ovo", "Feijão", "Peixe", "Grão-de-bico", "Tofu"],
  Carboidratos: ["Arroz", "Batata", "Mandioca", "Aveia", "Pão integral", "Milho"],
  Legumes: ["Abóbora", "Cenoura", "Abobrinha", "Brócolis", "Tomate", "Chuchu"],
  Verduras: ["Alface", "Espinafre", "Couve", "Rúcula", "Repolho"],
  Frutas: ["Banana", "Maçã", "Morangos", "Laranja", "Mamão"],
  "Outros acompanhamentos": ["Azeite", "Iogurte natural", "Queijo", "Ervas e temperos"],
};
const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const mealTypes: MealType[] = ["Café da manhã", "Almoço", "Lanche", "Jantar"];

export function HomePage({ progress, onNavigate, onOpenRecipe, onToggleFavorite }: PageProps & { onNavigate: (page: string) => void; onOpenRecipe: (recipe: Recipe) => void; onToggleFavorite: (id: string) => void }) {
  const today = new Date().toISOString().slice(0, 10);
  const missions = [
    { key: "recipe", title: "Descubra uma receita", icon: "📖", page: "receitas" },
    { key: "plate", title: "Monte uma combinação", icon: "🍽️", page: "pratos" },
    { key: "menu", title: "Organize uma refeição", icon: "🗓️", page: "cardapio" },
  ];
  return <div className="page home-page">
    <section className="hero-panel">
      <div className="hero-copy"><span className="eyebrow"><Sparkles size={14} /> SUA JORNADA, NO SEU RITMO</span>
        <h1>Pequenas escolhas.<br /><em>Mais equilíbrio.</em></h1>
        <p>Descubra receitas, monte pratos e aprenda sobre alimentação de um jeito leve e divertido.</p>
        <div className="hero-actions"><button className="button button-green" onClick={() => onNavigate("pratos")}>Começar jornada <ArrowRight size={17} /></button>
          <button className="button button-quiet" onClick={() => onNavigate("receitas")}>Conhecer receitas</button></div>
        <div className="hero-note"><span className="avatar-bubble">🥑</span><span><strong>Oi, eu sou a NutriBot!</strong><small>Uma ajudinha para explorar novas ideias.</small></span><button aria-label="Abrir NutriBot" onClick={() => onNavigate("nutribot")}><ArrowRight size={17} /></button></div>
      </div>
      <div className="hero-art"><div className="hero-sun"></div><img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85" alt="Bowl colorido com vegetais frescos" /><div className="floating-label"><span>🌿</span><b>Variedade<br />com sabor</b></div></div>
    </section>
    <section className="stats-strip">
      <Stat icon={<Sparkles />} value={progress.points} label="pontos conquistados" />
      <Stat icon={<Utensils />} value={progress.completed.length} label="desafios concluídos" />
      <Stat icon={<Heart />} value={progress.favorites.length} label="receitas favoritas" />
      <Stat icon={<Award />} value={`${Math.min(100, Math.round(progress.points / 10))}%`} label="do próximo nível" />
    </section>
    <SectionHeading eyebrow="EXPLORE NO SEU TEMPO" title="O que vamos descobrir hoje?" action="Ver todas as receitas" onAction={() => onNavigate("receitas")} />
    <div className="module-grid">{modules.map((m) => <button key={m.id} className={`module-card ${m.color}`} onClick={() => onNavigate("receitas")}><span className="module-no">{m.number}</span><span className="module-icon">{m.id === "almocos" ? "🍲" : m.id === "jantares" ? "🥗" : "🥞"}</span><h3>{m.title}</h3><p>{m.description}</p><span className="module-link">Explorar módulo <ArrowRight size={16} /></span></button>)}</div>
    <section className="daily-missions"><SectionHeading eyebrow="UM PASSO DE CADA VEZ" title="Missões de hoje" /><div className="mission-grid">{missions.map((mission) => { const done = progress.completed.includes(`daily:${today}:${mission.key}`); return <article className={`mission-item ${done ? "done" : ""}`} key={mission.key}><span>{mission.icon}</span><div><strong>{mission.title}</strong><small>{done ? "Concluída · +10 pontos" : "Uma ideia simples para explorar"}</small></div><button onClick={() => onNavigate(mission.page)} aria-label={`Ir para missão: ${mission.title}`}>{done ? <Check size={16} /> : <ArrowRight size={16} />}</button></article>; })}</div></section>
    <SectionHeading eyebrow="UMA IDEIA PARA COMEÇAR" title="Receitas que combinam com você" action="Abrir biblioteca" onAction={() => onNavigate("receitas")} />
    <div className="recipe-grid home-recipes">{recipes.slice(0, 3).map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} favorite={progress.favorites.includes(recipe.id)} onOpen={() => onOpenRecipe(recipe)} onFavorite={() => onToggleFavorite(recipe.id)} />)}</div>
    <section className="ebook-banner"><span className="ebook-emoji">📖</span><div><span className="eyebrow">UM GUIA PARA LEVAR COM VOCÊ</span><h2>Receitas práticas e saborosas<br />para sua rotina.</h2><p>Conheça o e-book e explore os três módulos do projeto.</p></div><button className="button button-green" onClick={() => onNavigate("ebook")}>Conhecer o e-book <ArrowRight size={16} /></button></section>
  </div>;
}

export function RecipesPage({ progress, onToggleFavorite, onOpenRecipe }: PageProps & { onToggleFavorite: (id: string) => void; onOpenRecipe: (recipe: Recipe) => void }) {
  const [active, setActive] = useState<ModuleId | "todos">("todos");
  const [search, setSearch] = useState("");
  const shown = recipes.filter((r) => (active === "todos" || r.module === active) && r.title.toLocaleLowerCase("pt-BR").includes(search.toLocaleLowerCase("pt-BR")));
  return <div className="page"><PageIntro eyebrow="BIBLIOTECA DE RECEITAS" title="Comida de verdade, ideias para variar." description="Escolha uma receita, veja os ingredientes e adapte com o que você tem em casa." />
    <div className="recipe-controls"><div className="search-box"><span>⌕</span><input aria-label="Buscar receitas" placeholder="Buscar uma receita..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      <div className="filter-pills"><button className={active === "todos" ? "active" : ""} onClick={() => setActive("todos")}>Todas <span>30</span></button>{modules.map((m) => <button key={m.id} className={active === m.id ? "active" : ""} onClick={() => setActive(m.id)}>{m.number} · {m.title}</button>)}</div></div>
    {shown.length ? <div className="recipe-grid">{shown.map((r) => <RecipeCard key={r.id} recipe={r} favorite={progress.favorites.includes(r.id)} onFavorite={() => onToggleFavorite(r.id)} onOpen={() => onOpenRecipe(r)} />)}</div> : <EmptyState title="Não encontramos essa receita" text="Tente outro nome ou escolha um módulo diferente." />}
  </div>;
}

export function PlatePage({ progress, onSavePlate, onComplete }: PageProps & { onSavePlate: (meal: string, foods: string[]) => void; onComplete: (action: string, label: string, points: number) => void }) {
  const [meal, setMeal] = useState("Almoço");
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (food: string) => setSelected((s) => s.includes(food) ? s.filter((x) => x !== food) : [...s, food]);
  const save = () => {
    if (!selected.length) return;
    onSavePlate(meal, selected);
    onComplete(`plate:${meal}:${[...selected].sort().join("|")}`, "Nova combinação montada", 10);
    onComplete("first-plate", "Primeiro prato montado", 30);
    onComplete(`daily:${new Date().toISOString().slice(0, 10)}:plate`, "Missão diária: montar uma combinação", 10);
  };
  return <div className="page"><PageIntro eyebrow="DESAFIO INTERATIVO" title="Monte um prato com variedade." description="Combine alimentos que você gosta. Não há escolhas proibidas: explore cores, texturas e sabores." />
    <div className="builder-layout"><section className="builder-panel"><div className="builder-top"><div><span className="eyebrow">ESCOLHA SUA REFEIÇÃO</span><h2>O que vamos montar?</h2></div><select aria-label="Tipo de refeição" value={meal} onChange={(e) => setMeal(e.target.value)}>{["Café da manhã", "Almoço", "Jantar"].map((x) => <option key={x}>{x}</option>)}</select></div>
      {Object.entries(foodGroups).map(([group, foods]) => <div className="food-group" key={group}><h3>{group}</h3><div className="food-options">{foods.map((food) => <button key={food} className={selected.includes(food) ? "selected" : ""} onClick={() => toggle(food)}>{selected.includes(food) && <Check size={14} />}{food}</button>)}</div></div>)}
      <button className="button button-green" disabled={!selected.length} onClick={save}><Sparkles size={16} /> Salvar minha combinação</button></section>
      <aside className="plate-preview"><span className="eyebrow">SEU PRATO</span><div className={`plate-dish ${selected.length ? "has-items" : ""}`}><div className="plate-items">{selected.length ? selected.map((x) => <span key={x}>{x}</span>) : <div className="plate-empty"><span>🍽️</span><p>Selecione alimentos<br />para começar</p></div>}</div></div>
        <h3>{meal} com variedade</h3><p>{selected.length >= 3 ? "Que combinação colorida! Variar grupos de alimentos pode deixar a refeição interessante e saborosa." : "Experimente combinar itens de diferentes grupos para explorar sabores e texturas."}</p>
        {progress.favoritePlates.length > 0 && <div className="saved-plates"><strong>Combinações salvas</strong>{progress.favoritePlates.slice(-3).map((plate, i) => <small key={i}>{plate.meal}: {plate.foods.slice(0, 3).join(", ")}{plate.foods.length > 3 ? "…" : ""}</small>)}</div>}
      </aside></div>
  </div>;
}

export function PlannerPage({ progress, onSaveMenu, onComplete }: PageProps & { onSaveMenu: (menu: PlayerProgress["weeklyMenu"]) => void; onComplete: (action: string, label: string, points: number) => void }) {
  const [week, setWeek] = useState(progress.weeklyMenu);
  const setMeal = (day: string, type: MealType, value: string) => setWeek((current) => ({ ...current, [day]: { ...current[day], [type]: value } }));
  const assigned = Object.values(week).reduce((n, d) => n + Object.values(d).filter(Boolean).length, 0);
  return <div className="page"><PageIntro eyebrow="ORGANIZAÇÃO SEMANAL" title="Um cardápio flexível, do seu jeito." description="Planeje ideias para a semana e altere sempre que precisar. O planejamento é uma inspiração, não uma regra." />
    <div className="planner-toolbar"><div><strong>Semana organizada</strong><small>{assigned} escolha(s) no cardápio</small></div><button className="button button-green" disabled={!assigned} onClick={() => { onSaveMenu(week); onComplete("first-menu", "Primeiro cardápio organizado", 40); onComplete(`daily:${new Date().toISOString().slice(0, 10)}:menu`, "Missão diária: organizar uma refeição", 10); }}>Salvar cardápio <Check size={16} /></button></div>
    <div className="planner-grid">{days.map((day) => <section key={day} className="day-card"><h3>{day}</h3>{mealTypes.map((type) => <label key={type} className="meal-select"><span>{type}</span><div><select aria-label={`${type} de ${day}`} value={week[day]?.[type] ?? ""} onChange={(e) => setMeal(day, type, e.target.value)}><option value="">Escolher receita</option>{recipes.map((r) => <option value={r.id} key={r.id}>{r.title}</option>)}</select><ChevronDown size={14} /></div></label>)}</section>)}</div>
    <div className="soft-note"><CircleHelp size={18} /><p>Use as ideias como ponto de partida. Ingredientes da estação e alimentos que você já tem também são ótimas opções.</p></div>
  </div>;
}

export function NutriBotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: "assistant", content: "Oi! Sou a NutriBot 🥑 Posso ajudar com as receitas do jogo, substituições culinárias e ideias variadas para organizar suas refeições. O que você gostaria de explorar?" }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const send = async (value = input) => {
    const text = value.trim(); if (!text || loading) return;
    const next = [...messages, { role: "user" as const, content: text }]; setMessages(next); setInput(""); setLoading(true); setError("");
    try { setMessages([...next, { role: "assistant", content: await sendChat(next.slice(-12)) }]); }
    catch { setError("Não consegui responder neste momento. Verifique sua conexão e tente novamente."); }
    finally { setLoading(false); }
  };
  return <div className="page"><PageIntro eyebrow="SUA COMPANHEIRA DE JORNADA" title="Converse com a NutriBot." description="Tire dúvidas sobre as receitas e descubra novas formas de variar suas refeições." />
    <div className="chat-layout"><aside className="bot-intro"><div className="avocado">🥑<span>✦</span></div><span className="eyebrow">NUTRIBOT</span><h2>Curiosidade combina com cuidado.</h2><p>Estou aqui para conversar sobre culinária e alimentação de forma acolhedora e sem julgamentos.</p><div className="privacy-note"><CircleHelp size={16} /><span>Não substituo orientação de nutricionista ou profissional de saúde.</span></div></aside>
      <section className="chat-card"><header><span className="bot-avatar">🥑</span><div><strong>NutriBot</strong><small><i></i> Pronta para conversar</small></div><span className="demo-badge">Assistente educativa</span></header>
        <div className="chat-messages" aria-live="polite">{messages.map((m, i) => <div key={i} className={`chat-message ${m.role}`}><span className="message-avatar">{m.role === "assistant" ? "🥑" : "🙂"}</span><p>{m.content}</p></div>)}{loading && <div className="chat-message assistant"><span className="message-avatar">🥑</span><p className="typing">Estou pensando<span>.</span><span>.</span><span>.</span></p></div>}</div>
        <div className="suggestions">{["Sugira uma receita rápida", "Como posso substituir o frango?", "Ideias para variar o almoço"].map((s) => <button key={s} onClick={() => void send(s)}>{s}</button>)}</div>
        {error && <p className="inline-error" role="alert">{error}</p>}
        <form className="chat-input" onSubmit={(e) => { e.preventDefault(); void send(); }}><input aria-label="Sua pergunta para a NutriBot" maxLength={1000} placeholder="Escreva sua pergunta..." value={input} onChange={(e) => setInput(e.target.value)} /><button className="send-button" disabled={!input.trim() || loading} aria-label="Enviar mensagem"><Send size={17} /></button></form>
        <small className="chat-disclaimer">Conteúdo educativo geral. Não oferece diagnóstico, dieta clínica ou recomendações médicas.</small>
      </section>
    </div>
  </div>;
}

export function EbookPage() {
  return <div className="page ebook-page"><section className="ebook-hero"><div><span className="eyebrow">DESAFIO PRATO SAUDÁVEL · E-BOOK</span><h1>APRENDA A ORGANIZAR SUA ALIMENTAÇÃO COM RECEITAS PRÁTICAS E SABOROSAS!</h1><p>Um material digital com ideias para inspirar sua rotina na cozinha, com receitas para diferentes momentos do dia.</p><a className="button button-green" href="https://pay.kiwify.com.br/svcHZ65" target="_blank" rel="noopener noreferrer">QUERO CONHECER O E-BOOK <ExternalLink size={16} /></a></div><div className="ebook-cover"><div>🥗</div><small>DESAFIO</small><strong>PRATO<br />SAUDÁVEL</strong><span>RECEITAS PARA SUA ROTINA</span></div></section>
    <section className="ebook-benefits"><SectionHeading eyebrow="O QUE VOCÊ VAI ENCONTRAR" title="Três módulos, muitas possibilidades." /><div className="module-grid">{modules.map((m) => <article className={`module-card ${m.color}`} key={m.id}><span className="module-no">{m.number}</span><span className="module-icon">{m.id === "almocos" ? "🍛" : m.id === "jantares" ? "🍲" : "🥗"}</span><h3>{m.id === "emagrecimento" ? "Receitas Saudáveis para Emagrecimento" : m.id === "almocos" ? "Almoços Saudáveis e Econômicos" : "Jantares Práticos e Saborosos"}</h3><p>{m.description}</p></article>)}</div></section>
    <section className="ebook-bottom"><Leaf size={24} /><div><h2>Um guia para explorar no seu ritmo.</h2><p>Conheça os detalhes do conteúdo na página oficial de compra.</p></div><a className="button button-green" href="https://pay.kiwify.com.br/svcHZ65" target="_blank" rel="noopener noreferrer">Conhecer o e-book <ExternalLink size={16} /></a></section>
    <p className="honesty-note">Informações sobre conteúdo e compra estão disponíveis na página oficial. Não há depoimentos ou resultados de clientes apresentados neste site.</p>
  </div>;
}

export function ProgressPage({ progress, onUpdateProfile }: PageProps & { onUpdateProfile: (name: string, avatar: string) => void }) {
  const [name, setName] = useState(progress.name);
  const avatars = ["🥑", "🍓", "🥕", "🍋", "🍊", "🥦"];
  const badges = [
    { id: "first-plate", title: "Prato colorido", desc: "Monte sua primeira combinação", icon: "🍽️" },
    { id: "first-recipe", title: "Receita descoberta", desc: "Explore uma receita", icon: "📖" },
    { id: "first-menu", title: "Organização em ação", desc: "Planeje sua semana", icon: "🗓️" },
    { id: "seven-challenges", title: "Passo a passo", desc: "Conclua sete desafios", icon: "🏅" },
  ];
  return <div className="page"><PageIntro eyebrow="SEU ESPAÇO" title="Sua jornada, suas conquistas." description="Acompanhe suas explorações e personalize seu perfil. Seu progresso fica salvo neste navegador." />
    <div className="profile-layout"><section className="profile-card"><div className="profile-avatar">{progress.avatar}</div><span className="eyebrow">NÍVEL {Math.floor(progress.points / 100) + 1}</span><h2>{progress.name}</h2><p>Exploradora de novos sabores</p><div className="level-progress"><span>{progress.points % 100} / 100 pontos para o próximo nível</span><i><b style={{ width: `${progress.points % 100}%` }} /></i></div><div className="profile-edit"><label htmlFor="player-name">Seu nome</label><input id="player-name" value={name} maxLength={24} onChange={(e) => setName(e.target.value)} /><div className="avatar-picker">{avatars.map((avatar) => <button key={avatar} className={progress.avatar === avatar ? "active" : ""} onClick={() => onUpdateProfile(name, avatar)} aria-label={`Escolher avatar ${avatar}`}>{avatar}</button>)}</div><button className="button button-green" onClick={() => onUpdateProfile(name, progress.avatar)}>Salvar perfil</button></div></section>
      <div className="profile-content"><div className="stat-cards"><Stat icon={<Sparkles />} value={progress.points} label="pontos" /><Stat icon={<Utensils />} value={progress.completed.length} label="ações únicas" /><Stat icon={<Heart />} value={progress.favorites.length} label="favoritas" /></div><section className="achievements"><SectionHeading eyebrow="MEDALHAS & CONQUISTAS" title="Cada passo conta." />{badges.map((b) => { const earned = b.id === "seven-challenges" ? progress.completed.length >= 7 : progress.completed.includes(b.id); return <div className={`badge-row ${earned ? "earned" : ""}`} key={b.id}><span>{b.icon}</span><div><strong>{b.title}</strong><small>{b.desc}</small></div><span className="badge-status">{earned ? "Conquistada" : "A descobrir"}</span></div>; })}</section>
        <section className="history-card"><h3><Clock3 size={17} /> Atividade recente</h3>{progress.history.length ? progress.history.slice(0, 6).map((item, i) => <p key={`${item}${i}`}>{item}</p>) : <p>Suas atividades aparecerão aqui. Que tal montar um prato?</p>}</section></div></div>
  </div>;
}

export function AdminPage() {
  return <div className="page"><PageIntro eyebrow="ÁREA ADMINISTRATIVA" title="Painel de administração." description="Espaço reservado para futuras ferramentas de gestão de conteúdo." /><div className="admin-locked"><span>🔐</span><h2>Administração protegida</h2><p>O gerenciamento ainda não está habilitado nesta versão. A API já prevê proteção por token configurado no servidor; nenhuma credencial administrativa é armazenada no aplicativo público.</p><div className="admin-capabilities"><span><Check size={15} /> Receitas e desafios</span><span><Check size={15} /> Conteúdo do e-book</span><span><Check size={15} /> Configuração da IA</span><span><Check size={15} /> Métricas de uso</span></div></div></div>;
}

export function RecipeModal({ recipe, favorite, onClose, onFavorite, onDiscover }: { recipe: Recipe; favorite: boolean; onClose: () => void; onFavorite: () => void; onDiscover: () => void }) {
  return <div className="modal-backdrop" role="presentation" onClick={onClose}><section className="recipe-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}>
    <button className="modal-close" onClick={onClose} aria-label="Fechar"><X /></button><img className="modal-photo" src={recipe.image} alt={recipe.title} /><div className="modal-content"><span className="eyebrow">{moduleLabels[recipe.module]} · {recipe.minutes} MIN</span><h2 id="modal-title">{recipe.title}</h2><div className="modal-facts"><span><Clock3 size={15} /> {recipe.minutes} min</span><span><Utensils size={15} /> {recipe.servings} porção(ões)</span></div><h3>Ingredientes</h3><ul>{recipe.ingredients.map((item) => <li key={item}>{item}</li>)}</ul><h3>Modo de preparo</h3><p>{recipe.instructions}</p><div className="substitution"><strong>💡 Dica de substituição</strong><p>{recipe.substitution}</p></div><div className="modal-actions"><button className="button button-green" onClick={onDiscover}><Check size={16} /> Receita explorada</button><button className={`button button-outline ${favorite ? "is-favorite" : ""}`} onClick={onFavorite}><Heart size={16} fill={favorite ? "currentColor" : "none"} /> {favorite ? "Favoritada" : "Favoritar"}</button></div></div></section></div>;
}

type PageProps = { progress: PlayerProgress };
function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) { return <header className="page-intro"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></header>; }
function SectionHeading({ eyebrow, title, action, onAction }: { eyebrow: string; title: string; action?: string; onAction?: () => void }) { return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{action && <button className="text-button" onClick={onAction}>{action} <ArrowRight size={15} /></button>}</div>; }
function Stat({ icon, value, label }: { icon: ReactNode; value: string | number; label: string }) { return <div className="stat-item"><span className="stat-icon">{icon}</span><div><strong>{value}</strong><small>{label}</small></div></div>; }
function EmptyState({ title, text }: { title: string; text: string }) { return <div className="empty-state"><span>🥬</span><h3>{title}</h3><p>{text}</p></div>; }
