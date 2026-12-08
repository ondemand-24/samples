import { readdirSync, readFileSync } from "node:fs";
import { chat, type Msg } from "./ollama.ts";

// AIに渡す道具。実際に動かすのはこのプログラム
const tools: Record<string, (a: any) => string> = {
  list_files: (a) => readdirSync(a.dir).join("\n"),
  read_file: (a) => readFileSync(a.path, "utf8"),
};

const q = "memoフォルダを見て、会議は何時から？";
const messages: Msg[] = [{ role: "user", content: q }];
console.log(`あなた: ${q}`);

while (true) {
  const msg = await chat(messages); // AIが次の一手を決める
  messages.push(msg);
  if (!msg.tool_calls) break; // 道具を使わなければ答え
  for (const call of msg.tool_calls) {
    const { name, arguments: args } = call.function;
    console.log(`AI→道具: ${name}(${JSON.stringify(args)})`);
    const result = tools[name](args);
    messages.push({ role: "tool", content: result });
  }
}
console.log(`AI: ${messages.at(-1)!.content}`);
