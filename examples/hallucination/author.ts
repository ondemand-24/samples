// 小説の作者をAIに聞き、最初のトークンの候補と確率も表示する
const [title, careful] = [process.argv[2], process.argv[3] === "--careful"];
const ask = `小説『${title}』の作者は？名前だけ答えて。`;
const rule = "知らないことは、推測せずに「わかりません」と答えて。";
const messages = [{ role: "user", content: ask }];
if (careful) messages.unshift({ role: "system", content: rule });

const res = await fetch("http://localhost:11434/api/chat", {
  method: "POST",
  body: JSON.stringify({
    model: "qwen3-4b", stream: false, messages, logprobs: true, top_logprobs: 3,
    options: { temperature: 0, seed: 1 },
  }),
});
const { message, logprobs } = await res.json();
console.log(`AI: ${message.content}`);
const p = (lp: number) => (Math.exp(lp) * 100).toFixed(1);
const cands: any[] = logprobs[0].top_logprobs;
const top = cands.map((c) => `${c.token} ${p(c.logprob)}%`);
console.log(`最初のトークン: ${top.join(" | ")}`);
