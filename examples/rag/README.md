# AIに社内資料を読ませる仕組み（RAG）

YouTube・TikTok のショート動画で実際に動かしたコードです。

## 動かし方

1. [Ollama](https://ollama.com/) と Node.js をインストールする
2. モデルを入れて、コードの中の名前で呼べるようにする

   ```sh
   ollama pull qwen3:4b-instruct-2507-q4_K_M
   ollama cp qwen3:4b-instruct-2507-q4_K_M qwen3-4b
   ollama pull qwen3-embedding:0.6b
   ollama cp qwen3-embedding:0.6b qwen3-embed
   ```

3. 実行する

   ```sh
   npm install
   npx tsx norag.ts  # 資料を渡さずに聞く
   npx tsx rag.ts    # 近い資料を探して一緒に渡す
   ```

## ファイル

- docs.ts: 架空の会社の社内規則と質問
- embed.ts: ベクトル化とコサイン類似度
- ask.ts: AIに1回だけ質問する
- norag.ts: 資料なしで聞く
- rag.ts: 意味が近い資料を探して渡す

## 注意

- モデルや量子化、Ollama のバージョンが違うと結果は変わることがあります。
