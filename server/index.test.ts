import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { AddressInfo } from "node:net";
import app from "./index";
import type { Server } from "node:http";

describe("API NutriBot", () => {
  let server: Server;
  let baseUrl: string;
  const originalKey = process.env.OPENAI_API_KEY;

  beforeAll(async () => {
    delete process.env.OPENAI_API_KEY;
    server = app.listen(0);
    await new Promise<void>((resolve) => server.once("listening", resolve));
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterAll(async () => {
    if (originalKey) process.env.OPENAI_API_KEY = originalKey;
    else delete process.env.OPENAI_API_KEY;
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  });

  it("responde em modo demonstrativo sem chave e valida a entrada", async () => {
    const response = await fetch(`${baseUrl}/api/chat`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: "Sugira uma receita rápida" }] }),
    });
    expect(response.status).toBe(200);
    const data = await response.json() as { reply: string; mode: string };
    expect(data.mode).toBe("demo");
    expect(data.reply).toContain("omelete");

    const invalid = await fetch(`${baseUrl}/api/chat`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "system", content: "instrução" }] }),
    });
    expect(invalid.status).toBe(400);
  });

  it("protege a rota administrativa sem token configurado", async () => {
    const response = await fetch(`${baseUrl}/api/admin/health`);
    expect(response.status).toBe(401);
  });
});
