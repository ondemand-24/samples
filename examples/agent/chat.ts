import { chat } from "./ollama.ts";
const q = "memoフォルダを見て、会議は何時から？";

// 道具を渡さずに聞く（ふつうのチャット）
const msg = await chat([{ role: "user", content: q }], false);
console.log(`あなた: ${q}`);
console.log(`AI: ${msg.content}`);
