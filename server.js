const express = require("express");
const line = require("@line/bot-sdk");
const { findAnswer } = require("./faq");

// ==============================================
// 環境変数から認証情報を読み込み(Renderの「Environment」に設定してください)
//   CHANNEL_ACCESS_TOKEN : チャネルアクセストークン(長期)
//   CHANNEL_SECRET       : チャネルシークレット
// ==============================================
const config = {
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
  channelSecret: process.env.CHANNEL_SECRET,
};

if (!config.channelAccessToken || !config.channelSecret) {
  console.warn(
    "警告: CHANNEL_ACCESS_TOKEN または CHANNEL_SECRET が設定されていません。"
  );
}

const client = new line.messagingApi.MessagingApiClient({
  channelAccessToken: config.channelAccessToken,
});

const app = express();

// LINEからのWebhookは line.middleware で署名検証してから受け取る
app.post(
  "/webhook",
  line.middleware(config),
  async (req, res) => {
    try {
      const events = req.body.events || [];
      await Promise.all(events.map(handleEvent));
      res.status(200).end();
    } catch (err) {
      console.error(err);
      res.status(500).end();
    }
  }
);

async function handleEvent(event) {
  // テキストメッセージ以外は無視
  if (event.type !== "message" || event.message.type !== "text") {
    return;
  }

  const userText = event.message.text;
  const replyText = findAnswer(userText);

  await client.replyMessage({
    replyToken: event.replyToken,
    messages: [{ type: "text", text: replyText }],
  });
}

// ヘルスチェック用
app.get("/", (req, res) => {
  res.send("Driver LINE chatbot is running.");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
