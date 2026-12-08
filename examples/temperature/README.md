# AIに同じ質問をしても答えが変わる理由（temperature）

YouTube・TikTok のショート動画で実際に動かしたコードです。

## 動かし方

1. [Ollama](https://ollama.com/) と Node.js をインストールする
2. モデルを入れて、コードの中の名前で呼べるようにする

   ```sh
   ollama pull qwen3:4b-instruct-2507-q4_K_M
   ollama cp qwen3:4b-instruct-2507-q4_K_M qwen3-4b
   ```

3. 実行する

   ```sh
   npm install
   npx tsx temp.ts 0       # temperature 0 で5回
   npx tsx temp.ts 1.5     # temperature 1.5 で5回
   npx tsx dice.ts         # 最初の1文字の候補と確率
   ```

## ファイル

- temp.ts: 同じ質問を5回。temperature だけ変えて比べる（seed は回ごとに固定）
- dice.ts: 最初の1文字の候補（上位20）を取り出し、temperature 1 と 1.5 で確率を計算し直す（上位20だけで計算した近似）

## 注意

- モデルや量子化、Ollama のバージョンが違うと結果は変わることがあります。
