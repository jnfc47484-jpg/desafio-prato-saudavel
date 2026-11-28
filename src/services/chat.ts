import type { ChatMessage } from "../types";

export async function sendChat(messages: ChatMessage[]): Promise<string> {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
    });
    const data: { reply?: string; error?: string } = await response.json();
    if (!response.ok || !data.reply) throw new Error(data.error || "Não foi possível responder agora.");
    return data.reply;
  } catch {
    const text = [...messages].reverse().find((message) => message.role === "user")?.content.toLocaleLowerCase("pt-BR") ?? "";
    if (text.includes("receita") || text.includes("rápida")) {
      return "Uma ideia simples é a omelete com legumes: bata 2 ovos, junte cenoura ralada e abobrinha em cubos e cozinhe em frigideira até firmar. 🥚";
    }
    if (text.includes("substit") || text.includes("frango")) {
      return "Você pode variar uma receita com frango usando ovo, grão-de-bico, feijão ou tofu, conforme o gosto e a combinação. 🌿";
    }
    if (text.includes("cardápio") || text.includes("almoço")) {
      return "Para organizar um almoço, combine uma fonte de carboidrato, uma fonte de proteína e legumes ou verduras variados. Use o cardápio semanal como inspiração flexível. 🍲";
    }
    return "Posso ajudar com receitas, substituições culinárias e organização de refeições. Para necessidades individuais, procure um nutricionista ou profissional de saúde. 🥑";
  }
}
