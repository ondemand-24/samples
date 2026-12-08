// ローカルで動くAI（Ollama）に会話を送り、AIの返事を1つ受け取る
export type Msg = { role: string; content: string; tool_calls?: any[] };

// AIに「こういう道具があるよ」と伝える説明書き
const toolSpecs = [
  { type: "function", function: { name: "list_files", description: "フォルダの中のファイル名を一覧する",
    parameters: { type: "object", properties: { dir: { type: "string" } }, required: ["dir"] } } },
  { type: "function", function: { name: "read_file", description: "ファイルの中身を読む",
    parameters: { type: "object", properties: { path: { type: "string" } }, required: ["path"] } } },
];

const system = { role: "system", content: "1文で短く答えて" };

export async function chat(messages: Msg[], useTools = true): Promise<Msg> {
  const res = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    body: JSON.stringify({
      model: "qwen3-4b",
      messages: [system, ...messages],
      tools: useTools ? toolSpecs : undefined,
      stream: false,
      options: { temperature: 0, seed: 1 },
    }),
  });
  return (await res.json()).message;
}
