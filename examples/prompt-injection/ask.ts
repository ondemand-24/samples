// ローカルで動くAI（Ollama）に1回だけ送る。tools を渡すと「道具」も使える
export async function ask(system: string, user: string, tools?: object[]) {
  const res = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    body: JSON.stringify({
      model: "qwen3-4b",
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      tools,
      stream: false,
      options: { temperature: 0, seed: 1 },
    }),
  });
  return (await res.json()).message;
}
