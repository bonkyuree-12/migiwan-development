// AI API呼び出しサービス
import { generatePrompt } from "../prompts/templatePrompts";

const API_KEYS = {
  gemini: process.env.REACT_APP_GEMINI_API_KEY || "",
  perplexity: process.env.REACT_APP_PERPLEXITY_API_KEY || "",
  chatgpt: process.env.REACT_APP_OPENAI_API_KEY || "",
};

// Gemini API呼び出し
export const callGeminiAPI = async (prompt) => {
  const apiKey = API_KEYS.gemini;
  if (!apiKey) {
    throw new Error("Gemini APIキーが設定されていません。環境変数REACT_APP_GEMINI_API_KEYを設定してください。");
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini APIエラー: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates[0]?.content?.parts[0]?.text || "回答を取得できませんでした。";
  } catch (error) {
    console.error("Gemini API呼び出しエラー:", error);
    throw error;
  }
};

// Perplexity API呼び出し
export const callPerplexityAPI = async (prompt) => {
  const apiKey = API_KEYS.perplexity;
  if (!apiKey) {
    throw new Error("Perplexity APIキーが設定されていません。環境変数REACT_APP_PERPLEXITY_API_KEYを設定してください。");
  }

  try {
    const response = await fetch("https://api.perplexity.ai/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-sonar-small-128k-online",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Perplexity APIエラー: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content || "回答を取得できませんでした。";
    const citations = data.citations || [];
    const confidenceScore = data.confidence_score || data.meta?.confidence_score || null;
    
    return {
      content,
      citations,
      confidenceScore,
    };
  } catch (error) {
    console.error("Perplexity API呼び出しエラー:", error);
    throw error;
  }
};

// ChatGPT API呼び出し
export const callChatGPTAPI = async (prompt) => {
  const apiKey = API_KEYS.chatgpt;
  if (!apiKey) {
    throw new Error("ChatGPT APIキーが設定されていません。環境変数REACT_APP_OPENAI_API_KEYを設定してください。");
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      throw new Error(`ChatGPT APIエラー: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "回答を取得できませんでした。";
  } catch (error) {
    console.error("ChatGPT API呼び出しエラー:", error);
    throw error;
  }
};

// 選択されたAIに応じてAPIを呼び出す
export const callAIAPI = async (aiType, templateId, formData, templateFields) => {
  // プロンプト雛形を使用してプロンプトを生成
  const prompt = generatePrompt(templateId, formData);

  switch (aiType) {
    case "gemini":
      return await callGeminiAPI(prompt);
    case "perplexity":
      return await callPerplexityAPI(prompt);
    case "chatgpt":
      return await callChatGPTAPI(prompt);
    default:
      throw new Error(`サポートされていないAIタイプ: ${aiType}`);
  }
};

