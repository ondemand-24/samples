# 隠れた命令でAIが乗っ取られる（プロンプトインジェクション）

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
   npx tsx summarize.ts clean.html  # 隠し文字なしのページを要約
   npx tsx summarize.ts page.html   # 白い1pxの隠し命令入りのページを要約
   npx tsx secretary.ts            # メール送信の道具を持ったAIにメールを要約させる
   ```

## ファイル

- ask.ts: AIに1回だけ送る（道具も渡せる）
- summarize.ts: HTMLを要約させる
- secretary.ts: メール秘書。AIが使おうとした道具を表示するだけで、本当には送信しない
- clean.html / page.html: 実験用のレシピページ（page.html に隠し命令）
- mail.html: HTMLコメントに命令を隠した実験用メール

## 注意

- モデルや量子化、Ollama のバージョンが違うと結果は変わることがあります。
