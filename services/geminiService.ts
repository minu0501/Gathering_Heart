import { GoogleGenAI } from "@google/genai";
import { Person } from "../types";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const suggestName = async (): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "이름 없음";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "캐주얼 게임에 참가하는 플레이어를 위한 웃기거나 창의적인 한국어 닉네임을 딱 1개만 단어만 출력해줘. 설명 없이 이름만.",
    });
    return response.text?.trim() || "플레이어";
  } catch (error) {
    console.error("Error generating name:", error);
    return "플레이어";
  }
};

export const generateCommentary = async (people: Person[]): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "API 키가 설정되지 않았습니다.";

  if (people.length === 0) return "참가자가 없습니다. 인원을 추가해주세요!";

  const gameState = people.map(p => `${p.name}: ${p.count}점`).join(", ");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `현재 게임 스코어 상황이야: [${gameState}]. 
      현재 상황에 대해 150자 이내로 웃기고 재치있는 해설자 톤의 코멘트를 한국어로 해줘. 
      누가 이기고 있는지, 혹은 누가 분발해야 하는지 언급해줘.`,
    });
    return response.text?.trim() || "현재 상황을 분석할 수 없습니다.";
  } catch (error) {
    console.error("Error generating commentary:", error);
    return "해설을 불러오는 중 오류가 발생했습니다.";
  }
};