// テンプレートごとのプロンプト雛形

export const salesMaterialPrompt = (formData) => {
  const companyName = formData[0] || "";
  const contactName = formData[1] || "";
  const industry = formData[2] || "";
  const productName = formData[3] || "";
  const features = formData[4] || "";
  const price = formData[5] || "";
  const differences = formData[6] || "";

  return `営業資料を作成してください。

【会社情報】
会社名: ${companyName}
担当者名: ${contactName}
業種: ${industry || "未指定"}

【商品・サービス情報】
商品・サービス名: ${productName}
主な特徴:
${features}

【価格情報】
${price || "価格情報なし"}

【競合他社との違い】
${differences || "特になし"}

上記の情報を基に、営業資料として分かりやすく、魅力的な内容を作成してください。営業先に効果的に伝わるよう、構造化された形式で出力してください。`;
};

export const emailCreationPrompt = (formData) => {
  const recipient = formData[0] || "";
  const subject = formData[1] || "";
  const greeting = formData[2] || "";
  const body = formData[3] || "";
  const signature = formData[4] || "";

  return `ビジネスメールを作成してください。

【宛先】
${recipient}

【件名】
${subject}

【挨拶】
${greeting || "適切な挨拶文を生成してください"}

【本文内容】
${body}

【署名】
${signature || "署名なし"}

上記の情報を基に、適切なビジネスメールを作成してください。丁寧で分かりやすい表現で、件名、挨拶、本文、署名を含む完全なメール形式で出力してください。`;
};

export const businessCardPrompt = (formData) => {
  const name = formData[0] || "";
  const furigana = formData[1] || "";
  const companyName = formData[2] || "";
  const department = formData[3] || "";
  const position = formData[4] || "";
  const phone = formData[5] || "";
  const email = formData[6] || "";
  const address = formData[7] || "";

  return `名刺情報を整理・フォーマットしてください。

【個人情報】
氏名: ${name}
フリガナ: ${furigana || "未指定"}

【会社情報】
会社名: ${companyName}
部署名: ${department || "未指定"}
役職: ${position || "未指定"}

【連絡先】
電話番号: ${phone || "未指定"}
メールアドレス: ${email}
住所: ${address || "未指定"}

上記の名刺情報を基に、名刺登録用に整理された形式で出力してください。見やすく、検索しやすい形式で構造化してください。`;
};

export const summaryPrompt = (formData) => {
  const content = formData[0] || "";
  const length = formData[1] || "中程度";
  const importantPoints = formData[2] || "";
  const purpose = formData[3] || "";

  return `以下の内容を要約してください。

【要約する内容】
${content}

【要約の長さ】
${length}

【重要なポイント】
${importantPoints || "特に指定なし"}

【用途】
${purpose || "一般的な要約"}

上記の内容を、指定された長さで要約してください。重要なポイントを踏まえ、用途に適した形式で出力してください。`;
};

export const freeQuestionPrompt = (formData) => {
  const category = formData[0] || "";
  const question = formData[1] || "";
  const background = formData[2] || "";
  const answerFormat = formData[3] || "";

  return `以下の質問に回答してください。

【質問カテゴリ】
${category || "一般"}

【質問内容】
${question}

【背景・状況】
${background || "背景情報なし"}

【希望する回答形式】
${answerFormat || "標準的な回答形式"}

上記の質問に対して、背景情報を踏まえ、希望する回答形式に沿って、分かりやすく丁寧に回答してください。`;
};

// テンプレートIDとプロンプト関数のマッピング
export const promptTemplates = {
  sales_material: salesMaterialPrompt,
  email_creation: emailCreationPrompt,
  business_card: businessCardPrompt,
  summary: summaryPrompt,
  free_question: freeQuestionPrompt,
};

// テンプレートIDに基づいてプロンプトを生成
export const generatePrompt = (templateId, formData) => {
  const promptFunction = promptTemplates[templateId];
  if (!promptFunction) {
    // デフォルトのプロンプト生成
    return `以下の情報を基に、適切な回答を生成してください。\n\n${JSON.stringify(formData, null, 2)}`;
  }
  return promptFunction(formData);
};

