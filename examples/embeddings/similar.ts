import { embed, similarity } from "./embed.ts";
const words = ["犬", "猫", "トラック", "バナナ"];
const [dog, ...rest] = await embed(words);

for (const [i, v] of rest.entries()) {
  const s = similarity(dog, v).toFixed(2);
  console.log(`犬 と ${words[i + 1]}: ${s}`);
}
