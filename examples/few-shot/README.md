# 例を見せるとAIは化ける（Few-shot）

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
   npx tsx zero.ts  # 指示だけ
   npx tsx few.ts   # お手本を3組見せる
   ```

## ファイル

- ask.ts: AIに1回だけ質問する
- inquiries.ts: 分類したい問い合わせ
- zero.ts: 指示だけで分類させる
- few.ts: 質問と答えのお手本を見せて分類させる

## 注意

- モデルや量子化、Ollama のバージョンが違うと結果は変わることがあります。
