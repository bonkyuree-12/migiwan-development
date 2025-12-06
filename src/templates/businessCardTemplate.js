export const businessCardTemplate = {
  title: "名刺登録用テンプレート",
  fields: [
    {
      label: "氏名",
      placeholder: "山田 太郎",
      required: true,
    },
    {
      label: "フリガナ",
      placeholder: "ヤマダ タロウ",
      required: false,
    },
    {
      label: "会社名",
      placeholder: "株式会社○○",
      required: true,
    },
    {
      label: "部署名",
      placeholder: "営業部",
      required: false,
    },
    {
      label: "役職",
      placeholder: "部長",
      required: false,
    },
    {
      label: "電話番号",
      placeholder: "03-1234-5678",
      required: false,
    },
    {
      label: "メールアドレス",
      placeholder: "yamada@company.com",
      required: true,
    },
    {
      label: "住所",
      placeholder: "〒100-0001\n東京都千代田区千代田1-1-1",
      required: false,
      multiline: true,
    },
  ],
};

