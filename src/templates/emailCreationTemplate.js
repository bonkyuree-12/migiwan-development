export const emailCreationTemplate = {
  title: "メール作成テンプレート",
  fields: [
    {
      label: "宛先",
      placeholder: "example@company.com",
      required: true,
    },
    {
      label: "件名",
      placeholder: "お問い合わせについて",
      required: true,
    },
    {
      label: "挨拶",
      placeholder: "いつもお世話になっております。",
      required: false,
    },
    {
      label: "本文",
      placeholder: "この度は、お問い合わせいただきありがとうございます。\n\n[本文内容を記載してください]",
      required: true,
      multiline: true,
    },
    {
      label: "署名",
      placeholder: "株式会社○○\n担当：山田 太郎\nTEL: 03-1234-5678",
      required: false,
      multiline: true,
    },
  ],
};

