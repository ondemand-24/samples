import { ask } from "./ask.ts";
import { inquiries } from "./inquiries.ts";
const order = { role: "system", content: "問い合わせを分類して" };

// お手本を3つ見せる（質問と、理想の答えのペア）
const examples = [
  { role: "user", content: "返金はいつされますか" },
  { role: "assistant", content: "請求" },
  { role: "user", content: "画面が真っ白のまま動きません" },
  { role: "assistant", content: "不具合" },
  { role: "user", content: "CSVで書き出せるようにしてほしい" },
  { role: "assistant", content: "要望" },
];

for (const q of inquiries) {
  const a = await ask([order, ...examples, { role: "user", content: q }]);
  console.log(`Q: ${q}\nA: ${a}\n`);
}
