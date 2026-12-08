// 同じ質問を5回。temperature（ランダムさ）だけ変えて比べる
const temperature = Number(process.argv[2]);
const ask = "猫の名前を1つ考えて。名前だけ答えて。";

for (let i = 1; i <= 5; i++) {
  const res = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    body: JSON.stringify({
      model: "qwen3-4b", stream: false,
      messages: [{ role: "user", content: ask }],
      options: { temperature, seed: i },
    }),
  });
  const { message } = await res.json();
  console.log(`${i}回目: ${message.content}`);
}
