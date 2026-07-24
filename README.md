# ドライバー向けLINE FAQチャットボット

業務委託ドライバーからのよくある質問に、キーワードマッチングで自動回答するLINE公式アカウント連携の
Webhookサーバーです。

## 構成

- `server.js` … Webhook受信・LINE返信のメイン処理
- `faq.js` … 質問と回答のペアを管理するファイル(ここを編集してFAQを増やす)
- `package.json` … 依存パッケージ定義

## セットアップ手順

### 1. FAQ内容を編集する

`faq.js` の `faqList` に、質問キーワードと回答をペアで追加してください。
現在はサンプルとして給料日・希望休・シフト・契約・経費の5件が入っています。
実際によく来る質問と回答のリストをいただければ、こちらで反映します。

### 2. GitHubリポジトリを作成

このフォルダの内容をリポジトリ(例: `driver-line-chatbot`)にpushしてください。

### 3. Renderでデプロイ

1. Renderで「New Web Service」を作成し、GitHubリポジトリを連携
2. Build Command: `npm install`
3. Start Command: `npm start`
4. 「Environment」タブで以下の環境変数を設定
   - `CHANNEL_ACCESS_TOKEN` … LINE Developersで発行した「チャネルアクセストークン(長期)」
   - `CHANNEL_SECRET` … LINE公式アカウントのMessaging API設定画面にある「Channel secret」
5. デプロイ完了後に発行されるURL(例: `https://xxxx.onrender.com`)を控える

### 4. LINE公式アカウント側でWebhook URLを設定

LINE公式アカウントの管理画面 → 「Messaging API」設定 → 「Webhook URL」欄に、

```
https://xxxx.onrender.com/webhook
```

を入力し保存。「Webhookの利用」をオンにする。

### 5. 応答モードの確認

LINE公式アカウント管理画面の「応答設定」で、
- 応答モード: Bot
- あいさつメッセージ: 任意
- Webhook: オン
- 自動応答メッセージ: オフ推奨(FAQ botと重複するため)

に設定してください。

## 注意

- チャネルシークレット・チャネルアクセストークンは絶対にコードに直書きせず、環境変数で管理してください。
- 本サンプルはキーワード一致による簡易FAQ botです。表記ゆれ(例:「給料」「お給料」など)にも対応したい場合は
  `faq.js` のkeywords配列に類義語を追加してください。
