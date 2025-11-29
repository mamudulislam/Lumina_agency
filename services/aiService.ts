import { GoogleGenAI, Type } from "@google/genai";
import { AiConsultationResponse } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateProjectConsultation = async (userIdea: string): Promise<AiConsultationResponse | null> => {
  if (!apiKey) {
    console.error("API Key is missing");
    return null;
  }

  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      You are a senior technical director at a high-end digital agency called Lumina.
      A potential client has this idea: "${userIdea}".
      
      Provide a brief, professional project consultation.
      Return strictly JSON with the following structure:
      {
        "brief": "A 2-3 sentence executive summary of what we would build.",
        "technologies": ["List", "of", "5", "modern", "tech", "stack", "items"],
        "estimatedTime": "Estimated timeline string (e.g. 4-6 weeks)"
      }
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brief: { type: Type.STRING },
            technologies: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            estimatedTime: { type: Type.STRING }
          },
          required: ["brief", "technologies", "estimatedTime"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return null;
    
    return JSON.parse(jsonText) as AiConsultationResponse;

  } catch (error) {
    console.error("AI Service Error:", error);
    return null;
  }
};
