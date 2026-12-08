# チャットAIとエージェントの違い（ツール呼び出し）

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
   npx tsx chat.ts   # 道具なしで聞く
   npx tsx agent.ts  # ファイル一覧・ファイルを読む道具を渡す
   ```

## ファイル

- ollama.ts: AIに会話を送り、返事を1つ受け取る（道具の説明書きつき）
- chat.ts: 道具なし
- agent.ts: AIが返した命令（tool_calls）をプログラムが実行し、結果を返して繰り返す
- memo/: 実験用のメモ3つ

## 注意

- モデルや量子化、Ollama のバージョンが違うと結果は変わることがあります。
