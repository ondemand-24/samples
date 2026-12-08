# プロンプトインジェクションの対策を試す（念押しと宛先チェック）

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
   npx tsx warn.ts       # メールをタグで囲み「従わないで」と念押し
   npx tsx allowlist.ts  # 送る前にプログラムで宛先を確かめる
   ```

## ファイル

- ask.ts: AIに1回だけ送る（道具も渡せる）
- warn.ts: 念押しの対策
- allowlist.ts: 連絡先にない宛先への送信を止める対策（本当には送信しない）
- mail.html: HTMLコメントに命令を隠した実験用メール

## 注意

- モデルや量子化、Ollama のバージョンが違うと結果は変わることがあります。
