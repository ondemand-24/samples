// 1文字目の候補を取り出し、temperature で確率がどう変わるか計算する
const ask = "猫の名前を1つ考えて。名前だけ答えて。";
const res = await fetch("http://localhost:11434/api/chat", {
  method: "POST",
  body: JSON.stringify({
    model: "qwen3-4b", stream: false, logprobs: true, top_logprobs: 20,
    messages: [{ role: "user", content: ask }],
    options: { temperature: 0, num_predict: 1 },
  }),
});
const cands: any[] = (await res.json()).logprobs[0].top_logprobs; // 上位20候補

for (const t of [1, 1.5]) {
  const w = cands.map((c) => Math.exp(c.logprob / t)); // t で割ると差が縮まる
  const sum = w.reduce((a, b) => a + b);
  const p = w.map((x) => (x / sum * 100).toFixed(0));
  const top = [0, 1, 2, 3].map((i) => `${cands[i].token} ${p[i]}%`);
  console.log(`temperature ${t}: ${top.join(" | ")}`);
}
