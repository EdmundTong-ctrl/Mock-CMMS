import { GoogleGenAI, Type } from "@google/genai";
import { AISuggestion, WorkOrder } from "../types";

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

export const parseWorkOrderDraft = async (
  input: string
): Promise<Partial<WorkOrder> | null> => {
  try {
    const prompt = `
      You are an expert maintenance dispatcher.
      Extract structured work order details from the following unstructured request:
      "${input}"

      Infer the following fields:
      - title: A concise summary (e.g., "Pump Leak Repair").
      - assetName: The equipment mentioned.
      - description: A clean, professional description of the issue.
      - priority: One of [Low, Medium, High, Critical]. Base this on urgency words.
      - category: One of [Mechanical, Electrical, HVAC, Hydraulic, General].
      - location: Where the issue is.
      - estimatedHours: A reasonable guess for duration (number).

      Return JSON.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            assetName: { type: Type.STRING },
            description: { type: Type.STRING },
            priority: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
            category: { type: Type.STRING, enum: ["Mechanical", "Electrical", "HVAC", "Hydraulic", "General"] },
            location: { type: Type.STRING },
            estimatedHours: { type: Type.NUMBER },
          },
          required: ["title", "assetName", "description", "priority", "category"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as Partial<WorkOrder>;
    }
    return null;
  } catch (error) {
    console.error("Error parsing work order draft:", error);
    return null;
  }
};