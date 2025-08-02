import { GoogleGenAI } from "@google/genai";

async function generate(prompt) {
  // initialize client
  const ai = new GoogleGenAI({
    apiKey: "AIzaSyCwKBSrBdyCUrCe7XcMWd8x2s4Ou9BpVvI", // consider using env var in production
    vertexai: false
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-pro", 
    contents: [
      {
        role: "user",
        parts: [ {
            text: `${prompt} please write your response in less than 50 words`
          }],
      },
    ],
    config: {
            
            thinkingConfig: { thinkingBudget: -1 }, // allow full thinking
      responseMimeType: "text/plain",
      tools: [{ googleSearch: {} }],
    },
  });

  console.log(response.text);
  return response.text;
}

// usage
export default generate;
