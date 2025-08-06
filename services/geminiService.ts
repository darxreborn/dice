
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this example, we'll throw an error if the key is missing.
  console.warn("API_KEY environment variable not set. Fun fact feature will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const fetchMonopolyFact = async (): Promise<string> => {
  if (!API_KEY) {
    return "API key is not configured. Please set the API_KEY environment variable.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Tell me a fun and interesting fact about the board game Monopoly in one short sentence.',
      config: {
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching fun fact from Gemini:", error);
    return "Could not fetch a fun fact at this time. Please try again later.";
  }
};
