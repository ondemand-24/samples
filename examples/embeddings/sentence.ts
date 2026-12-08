import { embed, similarity } from "./embed.ts";
const q = "パスワードを忘れた";
const others = ["ログインできない", "今日はいい天気"];
const [a, ...vs] = await embed([q, ...others]);

for (const [i, v] of vs.entries()) {
  const s = similarity(a, v).toFixed(2);
  console.log(`「${q}」と「${others[i]}」: ${s}`);
}
