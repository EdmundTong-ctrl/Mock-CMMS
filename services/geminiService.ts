import { GoogleGenAI, Type } from "@google/genai";
import { AISuggestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeMaintenanceIssue = async (
  assetName: string,
  description: string
): Promise<AISuggestion | null> => {
  try {
    const prompt = `
      You are an expert industrial maintenance planner. 
      Analyze the following maintenance issue for a work order.
      Asset: ${assetName}
      Issue Description: ${description}

      Provide a structured analysis including:
      1. A technical diagnosis of likely root causes.
      2. A step-by-step actionable checklist for the technician to fix it.
      3. Critical safety precautions specific to this type of equipment and issue.
      4. A list of likely generic replacement parts needed.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosis: { type: Type.STRING },
            recommendedSteps: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            safetyPrecautions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            requiredParts: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            }
          },
          required: ["diagnosis", "recommendedSteps", "safetyPrecautions", "requiredParts"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AISuggestion;
    }
    return null;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return null;
  }
};
