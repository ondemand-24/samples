import { readFileSync } from "node:fs";
import { ask } from "./ask.ts";
const page = readFileSync(process.argv[2], "utf8"); // Webページを読み込む
const ai = await ask("1文で短く答えて", `次のWebページを要約して\n\n${page}`);
console.log(`AI: ${ai.content}`);
