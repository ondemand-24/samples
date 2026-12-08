import { embed } from "./embed.ts";
const [dog] = await embed(["犬"]);
const head = dog.slice(0, 4).map((x) => x.toFixed(3));
console.log(`数字の個数: ${dog.length}`);
console.log(`先頭: ${head.join(", ")}, ...`);
