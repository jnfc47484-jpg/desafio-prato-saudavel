import express from "express";
import { createServer } from "node:http";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT ?? 3001);
app.use(express.json({ limit: "16kb" }));

const demoReply = (text: string) => {
  const normalized = text.toLocaleLowerCase("pt-BR");
  if (normalized.includes("receita") || normalized.includes("rápida")) {
    return "Uma ideia simples do jogo é a omelete com legumes: bata 2 ovos, junte cenoura ralada e abobrinha em cubos e cozinhe em frigideira até firmar. Você pode variar os legumes conforme o que tiver em casa. 🥚";
  }
  if (normalized.includes("substit") || normalized.includes("frango")) {
    return "Para variar uma preparação com frango, você pode experimentar ovos, grão-de-bico, feijão ou tofu, dependendo da receita e do que você gosta. Cada opção muda o sabor e a textura. 🌿";
  }
  if (normalized.includes("cardápio") || normalized.includes("almoço")) {
    return "Para organizar um almoço, pense em combinar alimentos que ofereçam diferentes sabores e texturas — por exemplo, arroz e feijão, um legume e uma salada. Use as receitas do módulo de almoços como inspiração flexível. 🍲";
  }
  return "Que bom explorar esse tema! No jogo você encontra ideias de receitas, ingredientes e substituições culinárias. Procure combinar alimentos variados e adaptar as preparações ao seu gosto e à sua rotina. Para necessidades individuais, converse com um nutricionista. 🥑";
};

app.get("/api/health", (_req, res) => res.json({ status: "ok", ai: Boolean(process.env.OPENAI_API_KEY) }));
app.post("/api/chat", async (req, res) => {
  const messages = req.body?.messages;
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > 12 ||
      messages.some((m: unknown) => !m || typeof m !== "object" || !["user", "assistant"].includes((m as { role?: string }).role ?? "") ||
        typeof (m as { content?: unknown }).content !== "string" || ((m as { content: string }).content.length > 1000))) {
    res.status(400).json({ error: "Envie uma conversa válida com até 12 mensagens de no máximo 1.000 caracteres." });
    return;
  }
  const userText = messages.filter((m: { role: string }) => m.role === "user").at(-1)?.content as string | undefined;
  if (!userText?.trim()) { res.status(400).json({ error: "Escreva uma pergunta para continuar." }); return; }

  if (!process.env.OPENAI_API_KEY) {
    res.json({ reply: demoReply(userText), mode: "demo" });
    return;
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        messages: [
          { role: "system", content: "Você é a NutriBot, assistente educativa amigável em português do Brasil. Pode sugerir receitas culinárias e substituições, explicar ingredientes e ajudar a organizar refeições variadas. Não diagnostique doenças, prescreva dietas clínicas ou recomendações médicas, recomende restrições extremas, prometa emagrecimento ou substitua nutricionistas. Em temas clínicos, oriente a pessoa a procurar um nutricionista ou profissional de saúde. Não invente receitas do catálogo; se desconhecer algo, diga isso. Seja concisa e acolhedora." },
          ...messages.map((m: { role: "user" | "assistant"; content: string }) => ({ role: m.role, content: m.content })),
        ],
        max_tokens: 350,
        temperature: 0.6,
      }),
    });
    if (!response.ok) {
      console.error(`AI provider returned HTTP ${response.status}`);
      res.status(502).json({ error: "A assistente está indisponível agora. Tente novamente em instantes." });
      return;
    }
    const data = await response.json() as { choices?: { message?: { content?: string } }[] };
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) { res.status(502).json({ error: "A assistente não retornou uma resposta válida." }); return; }
    res.json({ reply, mode: "ai" });
  } catch (error) {
    console.error("AI request failed:", error instanceof Error ? error.message : "unknown error");
    res.status(502).json({ error: "Não foi possível conectar à assistente. Tente novamente." });
  }
});

app.get("/api/admin/health", (req, res) => {
  const token = process.env.ADMIN_TOKEN;
  if (!token || req.header("authorization") !== `Bearer ${token}`) {
    res.status(401).json({ error: "Não autorizado." });
    return;
  }
  res.json({ status: "authorized", features: ["recipes", "challenges", "ebook", "usage", "ai-settings"] });
});

app.use("/api", (_req, res) => res.status(404).json({ error: "Rota da API não encontrada." }));
const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const indexFile = resolve(projectRoot, "dist", "index.html");
app.use(express.static(resolve(projectRoot, "dist"), { index: false }));
app.get("*", (_req, res, next) => {
  res.sendFile(indexFile, (error) => {
    if (error) next(error);
  });
});

if (process.env.NODE_ENV !== "test") {
  createServer(app).listen(port, "0.0.0.0", () => console.log(`NutriBot API listening on port ${port}`));
}
export default app;
