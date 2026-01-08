
import { GoogleGenAI, Type } from "@google/genai";
import { JapaneseItem, QuizQuestion } from "../types";

// 가이드라인: 항상 new GoogleGenAI({ apiKey: process.env.API_KEY })를 사용해야 합니다.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDailyLessons = async (): Promise<JapaneseItem[]> => {
  try {
    // 가이드라인: ai.models.generateContent를 사용하여 직접 쿼리합니다.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "당신은 네이버 일본어 사전 편집자입니다. JLPT N3 수준의 단어와 문법 10개를 선정하여 정확한 정보를 제공하세요. 한자는 반드시 후리가나를 포함하고, 뜻은 한국어 사전적 의미를 정확히 따르며, 예문은 자연스럽고 실용적인 N3 수준 문장으로 작성하세요. 설명(explanation)은 군더더기 없이 사전식으로 작성합니다.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              kanji: { type: Type.STRING, description: '한자 표기' },
              furigana: { type: Type.STRING, description: '히라가나(후리가나) 표기' },
              meaning: { type: Type.STRING, description: '한국어 뜻' },
              explanation: { type: Type.STRING, description: '사전적 정의' },
              exampleSentence: { type: Type.STRING, description: '일본어 예문 (예: 漢字(かんじ)を書(か)く)' },
              exampleMeaning: { type: Type.STRING, description: '예문 한국어 해석' },
              category: { type: Type.STRING, enum: ['단어', '문법'] }
            },
            required: ['id', 'kanji', 'furigana', 'meaning', 'explanation', 'exampleSentence', 'exampleMeaning', 'category']
          }
        }
      }
    });

    // 가이드라인: response.text 속성을 직접 사용합니다 (메서드 아님).
    const text = response.text?.trim() || "[]";
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating lessons:", error);
    return [];
  }
};

export const generateQuizFromLessons = async (lessons: JapaneseItem[]): Promise<QuizQuestion[]> => {
  const lessonContext = lessons.map(l => `${l.kanji}(${l.furigana}): ${l.meaning}`).join(", ");
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `다음 학습 내용을 바탕으로 5개의 객관식 퀴즈를 생성하세요: ${lessonContext}.
      퀴즈 형식 지침:
      1. 질문은 반드시 '[한국어 뜻]에 알맞은 일본어는?' 형식이어야 합니다.
      2. 선택지(options)는 반드시 '한자(후리가나)' 형식이어야 합니다. (예: 努力(どりょく))
      3. 질문 문장 안에 일본어가 포함될 경우 반드시 한국어 뜻을 병기하세요.
      4. 설명(explanation)에는 왜 그것이 정답인지 간결하게 설명하세요.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              answerIndex: { type: Type.NUMBER },
              explanation: { type: Type.STRING }
            },
            required: ['question', 'options', 'answerIndex', 'explanation']
          }
        }
      }
    });

    const text = response.text?.trim() || "[]";
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating quiz:", error);
    return [];
  }
};
