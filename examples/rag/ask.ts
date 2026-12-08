// ローカルで動くAI（Ollama）に、1回だけ質問を送る
export async function ask(content: string): Promise<string> {
  const res = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    body: JSON.stringify({
      model: "qwen3-4b",
      messages: [
        { role: "system", content: "1文で短く答えて" },
        { role: "user", content },
      ],
      stream: false,
      options: { temperature: 0, seed: 1 },
    }),
  });
  return (await res.json()).message.content;
}
