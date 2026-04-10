import { GoogleGenAI } from "@google/genai";
import { TEACHER_CHAT_PROMPT, SPEAKING_CORRECTION_PROMPT } from "../prompts";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getAITeacherResponse = async (
  message: string,
  history: { role: 'user' | 'model', parts: { text: string }[] }[] = [],
  isBilingual: boolean = false
) => {
  const systemInstruction = TEACHER_CHAT_PROMPT(isBilingual);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: h.parts })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error getting AI response:", error);
    return "Oh no! My magic wand is a bit tired. Can you try again? ✨";
  }
};

export const analyzePronunciation = async (transcript: string, expectedText: string) => {
  const systemInstruction = SPEAKING_CORRECTION_PROMPT;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Expected Text: "${expectedText}"\nStudent Transcript: "${transcript}"`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error analyzing pronunciation:", error);
    return { score: 0, feedback: "I couldn't hear you clearly. Try again!", tips: "Speak closer to the microphone." };
  }
};
