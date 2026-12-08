# AIは言葉を「座標」で理解している（埋め込み）

YouTube・TikTok のショート動画で実際に動かしたコードです。

## 動かし方

1. [Ollama](https://ollama.com/) と Node.js をインストールする
2. モデルを入れて、コードの中の名前で呼べるようにする

   ```sh
   ollama pull qwen3-embedding:0.6b
   ollama cp qwen3-embedding:0.6b qwen3-embed
   ```

3. 実行する

   ```sh
   npm install
   npx tsx vector.ts    # 「犬」を数字の並びにする
   npx tsx similar.ts   # 犬と猫・トラック・バナナの近さ
   npx tsx sentence.ts  # 文どうしの近さ
   npx tsx map.ts       # 2次元に縮めた座標（図のための計算）
   ```

## ファイル

- embed.ts: 言葉を数字の並び（ベクトル）に変える関数と、コサイン類似度
- vector.ts: 「犬」のベクトルの長さと先頭
- similar.ts: 犬と他の単語の近さ
- sentence.ts: 文どうしの近さ
- map.ts: 主成分分析（PCA）で2次元に縮める

## 注意

- モデルや量子化、Ollama のバージョンが違うと結果は変わることがあります。
