
import { GoogleGenAI, Type } from "@google/genai";
import { UserInput, AnalysisResult } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generateInteractiveContent(input: UserInput): Promise<AnalysisResult> {
    const prompt = `
      [STRICT DATA SOURCE]
      article_url: ${input.url}
      article_text: """
      ${input.articleText}
      """
      
      [CONTEXT]
      Target Audience: ${input.target || "General Public"}
      Tone & Style: ${input.tone || "Informative and Engaging"}
      Platform: ${input.platform || "Web Desktop/Mobile"}

      [TASK]
      1. Analyze the provided 'article_text' as the core source.
      2. Identify verified FACTS (data, direct quotes, events) and analytical INFERENCES (predictions, reasons not explicitly stated but implied).
      3. Create a 3-step summary (short, bullet, deep).
      4. Generate 3 engaging quiz questions.
      5. Generate a YouTube search URL using relevant keywords.
    `;

    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `You are an "Article-based Interactive Content Auto-Generation AI".
        
        [STRICT RULES]
        - USE 'article_text' AS THE PRIMARY FACTUAL BASIS.
        - ALWAYS differentiate clearly between FACT (explicitly stated) and INFERENCE (analysis/context).
        - Format: JSON.
        
        [REQUIRED JSON FIELDS]
        - hook: Dramatic sentence.
        - metaInfo: {title, media, date, keywords[], originalUrl: "${input.url}"}
        - evidenceSnippets: 8 snippets from text.
        - factVsInference: {fact: string[], inference: string[], suggestion: string[]}
        - summary: {short: string, bullets: string[], deep: string}
        - analysis, concepts
        - selectedPlan
        - resourcePackage: {
            narration,
            engagementQuestions: Array of 3 {question, options[4], answer, explanation},
            imagePrompts: {thumbnail, scene1, scene2},
            shortformTitles,
            youtubeSearchUrl (Search query based on article context)
          }
        - htmlCode: Stands-alone HTML/CSS/JS.
        - pipelineDesign, requirementsTable, implementationReport, testReportTemplate, finalReportTemplate, checklist.
        
        Language: KOREAN.`,
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) throw new Error("AI 응답을 생성하지 못했습니다.");

    try {
      const parsedData = JSON.parse(text);
      if (parsedData.error) throw new Error(parsedData.error);
      return parsedData as AnalysisResult;
    } catch (e: any) {
      console.error("Parse Error:", text);
      throw new Error("데이터 분석 중 오류가 발생했습니다. 기사 본문을 충분히 포함했는지 확인해 주세요.");
    }
  }
}
