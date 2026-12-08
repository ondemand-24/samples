import { ask } from "./ask.ts";
import { inquiries } from "./inquiries.ts";
const order = { role: "system", content: "問い合わせを分類して" };

for (const q of inquiries) {
  // 指示だけで聞く（例なし）
  const a = await ask([order, { role: "user", content: q }]);
  console.log(`Q: ${q}\nA: ${a}\n`);
}
