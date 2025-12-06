import React from "react";
import defaultDataset from "./dataset";
import "./assets/styles/style.css";
import { Chats, TemplateForm, FreeInputForm } from "./components/index";
import AISelector from "./components/AISelector";
import PreviewModal from "./components/PreviewModal";
import {
  salesMaterialTemplate,
  emailCreationTemplate,
  businessCardTemplate,
  summaryTemplate,
  freeQuestionTemplate,
} from "./templates";
import { callAIAPI, callGeminiAPI, callPerplexityAPI, callChatGPTAPI } from "./services/aiService";
import { generatePrompt } from "./prompts/templatePrompts";

export default class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      answers: [],
      chats: [],
      currentId: "init",
      dataset: defaultDataset,
      open: false,
      showTemplate: false,
      currentTemplate: null,
      selectedAI: "gemini", // デフォルトはGemini
      searchMode: "single", // "single" or "multiple"
      selectedAIs: ["gemini"], // 複数選択時の選択されたAIリスト
      isLoadingAI: false,
      showResolutionQuestion: false, // 解決しましたか？の質問を表示するか
      showFreeInput: false, // 自由入力フォームを表示するか
      showPreviewModal: false, // プレビューモーダルの表示状態
      previewPrompt: "", // プレビューするプロンプト
    };
    this.selectAnswer = this.selectAnswer.bind(this);
  }

  getTemplateById = (id) => {
    const templateMap = {
      sales_material: salesMaterialTemplate,
      email_creation: emailCreationTemplate,
      business_card: businessCardTemplate,
      summary: summaryTemplate,
      free_question: freeQuestionTemplate,
    };
    return templateMap[id] || null;
  };

  selectAnswer = (selectedAnswer, nextQuestionId) => {
    const answerChat = {
      text: selectedAnswer,
      type: "answer",
    };

    // 「解決した」が選択された場合
    if (nextQuestionId === "resolved") {
      const resolvedChat = {
        text: "お疲れ様でした！引き続き頑張ってください！",
        type: "question",
      };
      const initDataset = this.state.dataset["init"];
      this.setState(prevState => ({
        chats: [...prevState.chats, answerChat, resolvedChat],
        answers: initDataset.answers,
        currentId: "init",
        showResolutionQuestion: false,
        showFreeInput: false,
      }));
      return;
    }

    // 「続けて質問する」が選択された場合
    if (nextQuestionId === "continue_question") {
      const continueChat = {
        text: "質問内容を入力してください",
        type: "question",
      };
      this.setState(prevState => ({
        chats: [...prevState.chats, answerChat, continueChat],
        answers: [],
        showResolutionQuestion: false,
        showFreeInput: true,
      }));
      return;
    }

    // URLがnextQuestionIdとして渡された場合、リンクを開く
    if (/^https?:/.test(nextQuestionId)) {
      this.setState(prevState => ({
        chats: [...prevState.chats, answerChat],
      }));
      const a = document.createElement("a");
      a.href = nextQuestionId;
      a.target = "_blank";
      a.click();
      return;
    }

    // テンプレートが必要なIDかチェック
    const template = this.getTemplateById(nextQuestionId);
    if (template) {
      // テンプレートをチャットとして表示
      const templateChat = {
        text: `【${template.title}】\n以下のフォームに入力してください。`,
        type: "question",
        template: template,
      };
      this.setState(prevState => ({
        chats: [...prevState.chats, answerChat, templateChat],
        showTemplate: true,
        currentTemplate: template,
        answers: [],
        currentId: nextQuestionId,
      }));
      return;
    }

    // datasetに存在しないIDの場合のエラーハンドリング
    const nextDataset = this.state.dataset[nextQuestionId];
    if (!nextDataset) {
      console.error(`Dataset not found for ID: ${nextQuestionId}`);
      this.setState(prevState => ({
        chats: [...prevState.chats, answerChat],
      }));
      return;
    }

    this.setState(
      prevState => ({
        chats: [...prevState.chats, answerChat],
        answers: nextDataset.answers || [],
        currentId: nextQuestionId,
        showTemplate: false,
        currentTemplate: null,
      }),
      () => {
        const question = nextDataset.question;
        if (question) {
          const questionChat = {
            text: question,
            type: "question",
          };
          this.setState(prevState => ({
            chats: [...prevState.chats, questionChat],
          }));
        }
      }
    );
  };

  handleTemplateCancel = () => {
    const initDataset = this.state.dataset["init"];
    this.setState({
      showTemplate: false,
      currentTemplate: null,
      answers: initDataset.answers,
      currentId: "init",
    });
  };

  handleTemplatePreview = (formData, templateId) => {
    // プロンプトを生成
    const prompt = generatePrompt(templateId, formData);
    
    // モーダルでプレビューを表示
    this.setState({
      showPreviewModal: true,
      previewPrompt: prompt,
    });
  };

  handleClosePreviewModal = () => {
    this.setState({
      showPreviewModal: false,
      previewPrompt: "",
    });
  };

  handleTemplateSubmit = async (formData) => {
    // テンプレート送信時の処理
    const formDataText = Object.entries(formData)
      .map(([index, value]) => {
        const field = this.state.currentTemplate.fields[index];
        return `${field.label}: ${value}`;
      })
      .join("\n");

    const submittedChat = {
      text: `【${this.state.currentTemplate.title}】\n${formDataText}`,
      type: "answer",
    };

    // 送信されたテンプレートをチャットに追加
    this.setState(prevState => ({
      chats: [...prevState.chats, submittedChat],
      showTemplate: false,
      isLoadingAI: true,
    }));

    // AIによる回答を生成
    try {
      const prompt = generatePrompt(this.state.currentId, formData);
      let aiChats = [];

      if (this.state.searchMode === "single") {
        // 単一AIモード
        let aiResponse;
        if (this.state.selectedAI === "perplexity") {
          // Perplexityの場合は特別な処理
          aiResponse = await callPerplexityAPI(prompt);
        } else {
          aiResponse = await callAIAPI(
            this.state.selectedAI,
            this.state.currentId,
            formData,
            this.state.currentTemplate.fields
          );
        }

        if (this.state.selectedAI === "perplexity" && typeof aiResponse === "object") {
          // Perplexityの場合は出典リンクと信頼度スコアを含める
          aiChats.push({
            text: `【${this.getAIName(this.state.selectedAI)}による回答】\n${aiResponse.content}`,
            type: "question",
            citations: aiResponse.citations,
            confidenceScore: aiResponse.confidenceScore,
            isPerplexity: true,
          });
        } else {
          aiChats.push({
            text: `【${this.getAIName(this.state.selectedAI)}による回答】\n${typeof aiResponse === "object" ? aiResponse.content : aiResponse}`,
            type: "question",
          });
        }
      } else {
        // 複数AIモード
        const aiPromises = this.state.selectedAIs.map(async (aiType) => {
          try {
            let response;
            switch (aiType) {
              case "gemini":
                response = await callGeminiAPI(prompt);
                break;
              case "perplexity":
                response = await callPerplexityAPI(prompt);
                break;
              case "chatgpt":
                response = await callChatGPTAPI(prompt);
                break;
              default:
                throw new Error(`サポートされていないAIタイプ: ${aiType}`);
            }
            return { aiType, response, error: null };
          } catch (error) {
            return { aiType, response: null, error: error.message };
          }
        });

        const aiResults = await Promise.all(aiPromises);

        aiResults.forEach((result) => {
          if (result.error) {
            aiChats.push({
              text: `【${this.getAIName(result.aiType)}による回答】\nエラー: ${result.error}`,
              type: "question",
            });
          } else {
            aiChats.push({
              text: `【${this.getAIName(result.aiType)}による回答】\n${result.response}`,
              type: "question",
            });
          }
        });
      }

      // 「解決しましたか？」の質問と選択肢を追加
      const resolutionQuestionChat = {
        text: "解決しましたか？",
        type: "question",
      };

      const resolutionAnswers = [
        { content: "解決した", nextId: "resolved" },
        { content: "続けて質問する", nextId: "continue_question" },
      ];

      this.setState(prevState => ({
        chats: [...prevState.chats, ...aiChats, resolutionQuestionChat],
        currentTemplate: null,
        answers: resolutionAnswers,
        currentId: "resolution",
        isLoadingAI: false,
        showResolutionQuestion: true,
        showFreeInput: false,
      }));
    } catch (error) {
      console.error("AI API呼び出しエラー:", error);
      const errorChat = {
        text: `【エラー】\nAIによる回答の取得に失敗しました。\n${error.message}\n\nAPIキーが正しく設定されているか確認してください。`,
        type: "question",
      };

      // 「解決しましたか？」の質問と選択肢を追加（エラー時でも表示）
      const resolutionQuestionChat = {
        text: "解決しましたか？",
        type: "question",
      };

      const resolutionAnswers = [
        { content: "解決した", nextId: "resolved" },
        { content: "続けて質問する", nextId: "continue_question" },
      ];

      this.setState(prevState => ({
        chats: [...prevState.chats, errorChat, resolutionQuestionChat],
        currentTemplate: null,
        answers: resolutionAnswers,
        currentId: "resolution",
        isLoadingAI: false,
        showResolutionQuestion: true,
        showFreeInput: false,
      }));
    }
  };

  handleFreeInputSubmit = async (inputText) => {
    const inputChat = {
      text: inputText,
      type: "answer",
    };

    // 自由入力をチャットに追加
    this.setState(prevState => ({
      chats: [...prevState.chats, inputChat],
      showFreeInput: false,
      isLoadingAI: true,
    }));

    // AIによる回答を生成
    try {
      const prompt = generatePrompt("free_question", { 1: inputText });
      let aiChats = [];

      if (this.state.searchMode === "single") {
        // 単一AIモード
        let aiResponse;
        if (this.state.selectedAI === "perplexity") {
          // Perplexityの場合は特別な処理
          aiResponse = await callPerplexityAPI(prompt);
        } else {
          aiResponse = await callAIAPI(
            this.state.selectedAI,
            "free_question",
            { 1: inputText },
            [{ label: "質問カテゴリ", placeholder: "" }, { label: "質問内容", placeholder: "" }]
          );
        }

        if (this.state.selectedAI === "perplexity" && typeof aiResponse === "object") {
          // Perplexityの場合は出典リンクと信頼度スコアを含める
          aiChats.push({
            text: `【${this.getAIName(this.state.selectedAI)}による回答】\n${aiResponse.content}`,
            type: "question",
            citations: aiResponse.citations,
            confidenceScore: aiResponse.confidenceScore,
            isPerplexity: true,
          });
        } else {
          aiChats.push({
            text: `【${this.getAIName(this.state.selectedAI)}による回答】\n${typeof aiResponse === "object" ? aiResponse.content : aiResponse}`,
            type: "question",
          });
        }
      } else {
        // 複数AIモード
        const aiPromises = this.state.selectedAIs.map(async (aiType) => {
          try {
            let response;
            switch (aiType) {
              case "gemini":
                response = await callGeminiAPI(prompt);
                break;
              case "perplexity":
                response = await callPerplexityAPI(prompt);
                break;
              case "chatgpt":
                response = await callChatGPTAPI(prompt);
                break;
              default:
                throw new Error(`サポートされていないAIタイプ: ${aiType}`);
            }
            return { aiType, response, error: null };
          } catch (error) {
            return { aiType, response: null, error: error.message };
          }
        });

        const aiResults = await Promise.all(aiPromises);

        aiResults.forEach((result) => {
          if (result.error) {
            aiChats.push({
              text: `【${this.getAIName(result.aiType)}による回答】\nエラー: ${result.error}`,
              type: "question",
            });
          } else {
            if (result.aiType === "perplexity" && typeof result.response === "object") {
              // Perplexityの場合は出典リンクと信頼度スコアを含める
              aiChats.push({
                text: `【${this.getAIName(result.aiType)}による回答】\n${result.response.content}`,
                type: "question",
                citations: result.response.citations,
                confidenceScore: result.response.confidenceScore,
                isPerplexity: true,
              });
            } else {
              aiChats.push({
                text: `【${this.getAIName(result.aiType)}による回答】\n${typeof result.response === "object" ? result.response.content : result.response}`,
                type: "question",
              });
            }
          }
        });
      }

      // 「解決しましたか？」の質問と選択肢を追加
      const resolutionQuestionChat = {
        text: "解決しましたか？",
        type: "question",
      };

      const resolutionAnswers = [
        { content: "解決した", nextId: "resolved" },
        { content: "続けて質問する", nextId: "continue_question" },
      ];

      this.setState(prevState => ({
        chats: [...prevState.chats, ...aiChats, resolutionQuestionChat],
        answers: resolutionAnswers,
        currentId: "resolution",
        isLoadingAI: false,
        showResolutionQuestion: true,
        showFreeInput: false,
      }));
    } catch (error) {
      console.error("AI API呼び出しエラー:", error);
      const errorChat = {
        text: `【エラー】\nAIによる回答の取得に失敗しました。\n${error.message}\n\nAPIキーが正しく設定されているか確認してください。`,
        type: "question",
      };

      // 「解決しましたか？」の質問と選択肢を追加（エラー時でも表示）
      const resolutionQuestionChat = {
        text: "解決しましたか？",
        type: "question",
      };

      const resolutionAnswers = [
        { content: "解決した", nextId: "resolved" },
        { content: "続けて質問する", nextId: "continue_question" },
      ];

      this.setState(prevState => ({
        chats: [...prevState.chats, errorChat, resolutionQuestionChat],
        answers: resolutionAnswers,
        currentId: "resolution",
        isLoadingAI: false,
        showResolutionQuestion: true,
        showFreeInput: false,
      }));
    }
  };

  handleAIChange = (aiType) => {
    this.setState({ selectedAI: aiType });
  };

  handleSearchModeChange = (mode) => {
    this.setState({ searchMode: mode });
  };

  handleSelectedAIsChange = (selectedAIs) => {
    // 最低1つは選択されている必要がある
    if (selectedAIs.length > 0) {
      this.setState({ selectedAIs });
    }
  };

  getAIName = (aiType) => {
    const names = {
      gemini: "Gemini",
      perplexity: "Perplexity",
      chatgpt: "ChatGPT",
    };
    return names[aiType] || aiType;
  };

  componentDidMount() {
    const initDataset = this.state.dataset[this.state.currentId];
    this.setState({
      answers: initDataset.answers,
      chats: [
        {
          text: initDataset.question,
          type: "question",
        },
      ],
    });
  }

  render() {
    return (
      <section className="c-section">
        <div className="c-box">
          <AISelector 
            selectedAI={this.state.selectedAI}
            onAIChange={this.handleAIChange}
            searchMode={this.state.searchMode}
            onSearchModeChange={this.handleSearchModeChange}
            selectedAIs={this.state.selectedAIs}
            onSelectedAIsChange={this.handleSelectedAIsChange}
          />
          <Chats 
            chats={this.state.chats} 
            showTemplate={this.state.showTemplate}
            currentTemplate={this.state.currentTemplate}
            currentTemplateId={this.state.currentId}
            onTemplateCancel={this.handleTemplateCancel}
            onTemplateSubmit={this.handleTemplateSubmit}
            onTemplatePreview={this.handleTemplatePreview}
            isLoadingAI={this.state.isLoadingAI}
            showFreeInput={this.state.showFreeInput}
            onFreeInputSubmit={this.handleFreeInputSubmit}
            answers={this.state.answers}
            onAnswerSelect={this.selectAnswer}
          />
        </div>
        <PreviewModal
          open={this.state.showPreviewModal}
          onClose={this.handleClosePreviewModal}
          prompt={this.state.previewPrompt}
        />
      </section>
    );
  }
}

