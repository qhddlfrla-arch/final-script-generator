import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResponse, ScriptGenerationRequest } from "../types";

const getApiKey = () => {
  return import.meta.env.VITE_GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || '';
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });

// Step 1: Analyze Script and Suggest Topics
export const analyzeScriptAndSuggestTopics = async (
  script: string,
  category: string,
  customTitle?: string
): Promise<AnalysisResponse> => {
  const prompt = `
    역할: 당신은 대한민국 최고의 유튜브 전략가입니다.
    
    작업:
    1. 입력된 "원본 대본"을 심층 분석하여 바이럴 공식(Hook, 구조, 리텐션 전략)을 파악하세요.
    2. 카테고리 "${category}"에 맞는 이 구조를 활용했을 때 대박이 날 수 있는 "새로운 주제" 5가지를 제안하세요.
    ${customTitle ? '' : '3. 이 대본 스타일에 맞는 떡상할 만한 제목 3가지를 추천하세요.'}
    
    원본 대본:
    """
    ${script}
    """
    
    콘텐츠 카테고리: ${category}
    
    출력 포맷 (JSON):
    반드시 JSON 형식으로만 응답하세요.
    {
      "analysis": "분석 내용 (Markdown 형식으로 작성: 훅 분석, 구조, 킬러 포인트 등)",
      "suggestedTopics": ["주제 1", "주제 2", "주제 3", "주제 4", "주제 5"]${customTitle ? '' : ',\n      "suggestedTitles": ["제목 1", "제목 2", "제목 3"]'}
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING },
            suggestedTopics: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            ...(customTitle ? {} : {
              suggestedTitles: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            })
          },
          required: customTitle ? ["analysis", "suggestedTopics"] : ["analysis", "suggestedTopics", "suggestedTitles"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return {
      analysis: result.analysis || "분석에 실패했습니다.",
      suggestedTopics: result.suggestedTopics || [],
      suggestedTitles: result.suggestedTitles
    };

  } catch (error) {
    console.error("Analysis Error:", error);
    throw new Error("대본 분석 중 오류가 발생했습니다.");
  }
};

// Step 2: Generate Script based on Topic
export const generateFinalScript = async (data: ScriptGenerationRequest): Promise<string> => {
  const finalLength = data.videoLength || '15분';
  const styleDescription = data.scriptStyle === 'dialogue' 
    ? '대화 형식 (등장인물 간 주고받는 대화로 구성)' 
    : '나레이션 형식 (단독 나레이터가 진행)';
  
  const prompt = `
    역할: 당신은 100만 유튜버의 메인 작가입니다.
    
    작업:
    분석된 "바이럴 구조"를 바탕으로, 선택된 "새로운 주제"에 맞춰 100% 최적화된 대본을 작성하세요.
    
    입력 정보:
    - 콘텐츠 카테고리: "${data.category || '일반'}"
    - 선택된 주제: "${data.targetTopic}"
    ${data.newTitle ? `- 영상 제목: "${data.newTitle}"` : ''}
    - 예상 영상 길이: ${finalLength}
    - 대본 스타일: ${styleDescription}
    ${data.myIdea ? `- 핵심 지침 및 아이디어 (반드시 반영): "${data.myIdea}"` : ''}
    - 원본의 구조 분석: 
      ${data.analysis}
    - 원본 대본 참고용:
      """
      ${data.originalScript}
      """
      
    지침:
    1. 원본의 호흡, 문체, 긴장감 조성 방식을 그대로 모방하되 내용은 새로운 주제로 채우세요.
    2. 예상 영상 길이 ${finalLength}에 맞춰 적절한 분량으로 작성하세요.
    3. ${styleDescription}로 작성하세요.
       ${data.scriptStyle === 'dialogue' ? '- 등장인물의 이름을 명시하고 대화를 주고받는 형식으로 작성하세요.\n       - 예: "진행자: 여러분, 오늘은~", "게스트: 정말 놀라운데요?"' : '- 나레이터가 직접 시청자에게 말하는 형식으로 작성하세요.\n       - 예: "여러분, 오늘 제가 소개할 이야기는..."'}
    4. [오프닝], [본론], [클라이막스], [마무리] 등 구조를 명확히 구분하세요.
    5. 편집자에게 주는 지시문(예: *빠른 화면 전환*, *자료 화면*)을 포함하세요.
    6. 언어는 자연스러운 한국어 구어체를 사용하세요.
    ${data.myIdea ? `7. **중요**: 다음 핵심 지침을 반드시 대본에 반영하세요: "${data.myIdea}"` : ''}
    
    출력:
    Markdown 형식으로 대본만 작성하세요.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.75,
      }
    });

    return response.text || "대본 생성에 실패했습니다.";

  } catch (error) {
    console.error("Generation Error:", error);
    throw new Error("대본 생성 중 오류가 발생했습니다.");
  }
};
