import { embed, similarity } from "./embed.ts";
import { ask } from "./ask.ts";
import { docs, question } from "./docs.ts";

// 1. 質問と資料を数字の並びにして、意味が近い順に並べる
const [q, ...vs] = await embed([question, ...docs]);
const ranked = docs
  .map((doc, i) => ({ doc, score: similarity(q, vs[i]) }))
  .sort((a, b) => b.score - a.score);
for (const r of ranked) console.log(`${r.score.toFixed(2)} ${r.doc}`);

// 2. 一番近い資料を、質問と一緒にAIへ渡す
const top = ranked[0].doc;
const prompt = `次の資料だけを使って答えて。\n資料: ${top}\n質問: ${question}`;
console.log(`AI: ${await ask(prompt)}`);
