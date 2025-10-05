import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";
import type { CreativeBlueprint } from "@/types/creative";

const MODEL_ID = "models/gemini-2.0-flash";
const API_VERSION = "v1beta";

declare global {
  var __geminiClient: GoogleGenerativeAI | undefined;
}

const getGeminiClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set. Add it to your .env.local file.");
  }

  if (!globalThis.__geminiClient) {
    globalThis.__geminiClient = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }

  return globalThis.__geminiClient;
};

export const getMusicModel = () => {
  const client = getGeminiClient();

  return client.getGenerativeModel(
    {
      model: MODEL_ID,
      generationConfig: {
        temperature: 0.85,
        topP: 0.9,
        topK: 40,
        maxOutputTokens: 2048,
      },
      safetySettings: [
        {
          category: HarmCategory.HARM_CATEGORY_HARASSMENT,
          threshold: HarmBlockThreshold.BLOCK_LOW_AND_ABOVE,
        },
        {
          category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
          threshold: HarmBlockThreshold.BLOCK_LOW_AND_ABOVE,
        },
        {
          category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
          threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
          category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
          threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH,
        },
      ],
    },
    { apiVersion: API_VERSION },
  );
};

export type GeminiCreativeResponse = CreativeBlueprint;
