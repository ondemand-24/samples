// ローカルで動くAI（Ollama）で、言葉を数字の並び（ベクトル）に変える
export async function embed(texts: string[]): Promise<number[][]> {
  const res = await fetch("http://localhost:11434/api/embed", {
    method: "POST",
    body: JSON.stringify({ model: "qwen3-embed", input: texts }),
  });
  return (await res.json()).embeddings;
}

// 2つのベクトルの向きがどれだけ近いか（1に近いほど意味が近い）
export function similarity(a: number[], b: number[]) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return dot / Math.sqrt(na * nb);
}
