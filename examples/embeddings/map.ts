// 1024次元の座標を、主成分分析（PCA）で2次元に縮めて表示する（図のための計算）
import { embed } from "./embed.ts";
const words = ["犬", "猫", "トラック", "自動車", "バナナ", "りんご"];
const vs = await embed(words);
const d = vs[0].length;
const mean = Array.from({ length: d }, (_, j) => vs.reduce((s, v) => s + v[j], 0) / vs.length);
const X = vs.map((v) => v.map((x, j) => x - mean[j]));
const comps: number[][] = [];
for (let k = 0; k < 2; k++) {
  let w = Array.from({ length: d }, (_, j) => Math.sin(j + 1 + k));
  for (let it = 0; it < 200; it++) {
    const p = X.map((x) => x.reduce((s, xi, j) => s + xi * w[j], 0));
    let nw = w.map((_, j) => X.reduce((s, x, i) => s + x[j] * p[i], 0));
    for (const c of comps) { const dt = nw.reduce((s, x, j) => s + x * c[j], 0); nw = nw.map((x, j) => x - dt * c[j]); }
    const n = Math.hypot(...nw); w = nw.map((x) => x / n);
  }
  comps.push(w);
}
for (const [i, x] of X.entries()) {
  const [px, py] = comps.map((c) => x.reduce((s, xi, j) => s + xi * c[j], 0));
  console.log(`${words[i]} ${px.toFixed(3)} ${py.toFixed(3)}`);
}
