export const summaryTemplate = {
  title: "要約テンプレート",
  fields: [
    {
      label: "要約する内容",
      placeholder: "要約したい文章や内容を入力してください...",
      required: true,
      multiline: true,
    },
    {
      label: "要約の長さ",
      placeholder: "短め / 中程度 / 長め",
      required: false,
    },
    {
      label: "重要なポイント",
      placeholder: "特に強調したい点があれば記載してください",
      required: false,
      multiline: true,
    },
    {
      label: "用途",
      placeholder: "レポート / プレゼン資料 / メモ など",
      required: false,
    },
  ],
};

