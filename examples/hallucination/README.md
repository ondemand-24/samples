# AIがもっともらしい嘘をつく理由（ハルシネーション）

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
   npx tsx author.ts 月曜日の灯台守            # 架空の小説
   npx tsx author.ts 坊っちゃん                # 実在の小説
   npx tsx author.ts 月曜日の灯台守 --careful  # 「わかりません」と答えてよいと指示
   ```

## ファイル

- author.ts: 小説の作者をAIに聞き、最初のトークンの候補と確率も表示する

## 注意

- モデルや量子化、Ollama のバージョンが違うと結果は変わることがあります。
