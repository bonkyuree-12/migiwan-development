export const salesMaterialTemplate = {
  title: "営業資料テンプレート",
  fields: [
    {
      label: "会社名",
      placeholder: "株式会社○○",
      required: true,
    },
    {
      label: "担当者名",
      placeholder: "山田 太郎",
      required: true,
    },
    {
      label: "業種",
      placeholder: "IT・ソフトウェア",
      required: false,
    },
    {
      label: "商品・サービス名",
      placeholder: "クラウドサービス",
      required: true,
    },
    {
      label: "主な特徴",
      placeholder: "・特徴1\n・特徴2\n・特徴3",
      required: true,
      multiline: true,
    },
    {
      label: "価格",
      placeholder: "月額10,000円",
      required: false,
    },
    {
      label: "競合他社との違い",
      placeholder: "当社独自の機能により...",
      required: false,
      multiline: true,
    },
  ],
};

