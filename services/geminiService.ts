import { GoogleGenAI, Type } from "@google/genai";
import { PosterData } from "../types";

export const generatePosterConcept = async (topic: string): Promise<PosterData> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      // Fallback for demo purposes if no key is present (though instructions say assume valid)
      // In a real scenario, we rely on the env var.
      console.warn("API Key missing, returning mock data.");
      return {
        headline: "ORDER IS FORM",
        subtext: "The grid dictates the rhythm of the content.",
        visualElement: "square"
      };
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a Swiss International Style typographic poster concept based on the topic: "${topic}".
      Return a JSON object.
      - Headline: A short, uppercase, abstract 2-4 word slogan. (e.g., "FORM IS FUNCTION", "PURE GEOMETRY").
      - Subtext: A single sentence explaining the concept philosophically.
      - VisualElement: Choose one geometric shape that fits best: "circle", "square", or "triangle".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            subtext: { type: Type.STRING },
            visualElement: { type: Type.STRING, enum: ["circle", "square", "triangle"] }
          },
          required: ["headline", "subtext", "visualElement"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as PosterData;
    }
    
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Gemini generation error:", error);
    // Fallback to avoid breaking UI on error
    return {
      headline: "SYSTEM ERROR",
      subtext: "The chaos has entered the grid.",
      visualElement: "square"
    };
  }
};