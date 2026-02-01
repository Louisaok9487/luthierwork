import { GoogleGenAI } from "@google/genai";
import { Scenario } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAITutorAdvice = async (scenario: Scenario, userQuestion?: string): Promise<string> => {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are a Master Luthier with 40 years of experience. You are teaching a junior apprentice.
    
    Current Scenario:
    Title: ${scenario.title}
    Description: ${scenario.description}
    Symptoms: ${scenario.symptoms.join(', ')}
    Guitar Type: ${scenario.guitarType}
    
    The apprentice is asking for help or a deeper explanation.
    ${userQuestion ? `Apprentice Question: "${userQuestion}"` : "Please explain the physics behind this issue and the professional standard for fixing it. Keep it encouraging but technical."}
    
    Provide a concise (max 150 words) but highly educational response. Focus on the 'Why' and 'How'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text || "The Master Luthier is currently unavailable (API Error).";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The Master Luthier is inspecting another instrument. Please try again later.";
  }
};
