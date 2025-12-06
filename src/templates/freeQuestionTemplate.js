export const freeQuestionTemplate = {
  title: "自由質問テンプレート",
  fields: [
    {
      label: "質問カテゴリ",
      placeholder: "技術 / 営業 / その他",
      required: false,
    },
    {
      label: "質問内容",
      placeholder: "ご質問内容を詳しく記載してください...",
      required: true,
      multiline: true,
    },
    {
      label: "背景・状況",
      placeholder: "質問に至った背景や状況を教えてください",
      required: false,
      multiline: true,
    },
    {
      label: "希望する回答形式",
      placeholder: "簡潔に / 詳細に / 例を交えて など",
      required: false,
    },
  ],
};

