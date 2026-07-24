// ==============================================
// FAQ一覧
// ここに質問と回答を追加・編集してください。
// keywords: そのFAQにマッチさせたいキーワード(いずれかを含んでいれば一致)
// answer: 返信メッセージ本文
// ==============================================

const faqList = [
  {
    keywords: ["給料日", "支払い日", "振込日", "入金日"],
    answer: "給料日は毎月25日です。25日が土日祝の場合は前営業日に振込されます。",
  },
  {
    keywords: ["希望休", "休み申請", "シフト希望"],
    answer: "希望休は前月20日までに専用フォームからご申請ください。フォームのURLは管理者にご確認ください。",
  },
  {
    keywords: ["シフト", "勤務表", "スケジュール"],
    answer: "シフト表はシフト管理システムから確認できます。当月のシフトはトップ画面に表示されます。",
  },
  {
    keywords: ["契約", "契約内容", "契約書"],
    answer: "契約内容に関するご質問は担当者に直接お問い合わせください。担当窓口:◯◯◯◯",
  },
  {
    keywords: ["経費", "ガソリン代", "高速代"],
    answer: "経費精算については、領収書を添えて月末までに経費申請フォームからご提出ください。",
  },
];

// メニューに一致しない場合のデフォルト返信
const defaultAnswer =
  "申し訳ございません、該当するFAQが見つかりませんでした。担当者へ直接お問い合わせください。";

/**
 * ユーザーの発言テキストからFAQを検索する
 * @param {string} text
 * @returns {string} 回答メッセージ
 */
function findAnswer(text) {
  const normalized = text.trim();
  for (const faq of faqList) {
    if (faq.keywords.some((kw) => normalized.includes(kw))) {
      return faq.answer;
    }
  }
  return defaultAnswer;
}

module.exports = { faqList, findAnswer, defaultAnswer };
