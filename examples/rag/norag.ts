import { ask } from "./ask.ts";
import { question } from "./docs.ts";

// 資料を渡さずに、そのまま聞く
console.log(`質問: ${question}`);
console.log(`AI: ${await ask(question)}`);
