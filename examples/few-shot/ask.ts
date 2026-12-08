// ローカルで動くAI（Ollama）に、1回だけ質問を送る
export type Msg = { role: string; content: string };

export async function ask(messages: Msg[]) {
  const res = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    body: JSON.stringify({
      model: "qwen3-4b",
      messages,
      stream: false,
      options: { temperature: 0, seed: 1 },
    }),
  });
  return (await res.json()).message.content as string;
}
