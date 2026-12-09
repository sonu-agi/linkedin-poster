import { GoogleGenerativeAI } from "@google/generative-ai";

const getApiKey = () => import.meta.env.GEMINI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY;

let genAI: GoogleGenerativeAI | null = null;

const getGenAI = () => {
    const key = getApiKey();
    if (!key) {
        console.error("DEBUG: Gemini API key is MISSING in import.meta.env");
        throw new Error("Gemini API key not found. Check your .env file.");
    }
    if (!genAI) {
        genAI = new GoogleGenerativeAI(key);
    }
    return genAI;
};

export type Vibe = 'Detailed' | 'Punchy' | 'Thought-Leader';

export const refinePostWithAI = async (content: string, vibe: Vibe): Promise<string> => {
    const prompt = `Rewrite this technical LinkedIn post to be more engaging for an engineering audience while maintaining a professional, clear tone. Use bullet points where appropriate.
  
  Vibe to achieve: ${vibe}
  
  Original Content:
  ${content}
  
  Respond ONLY with the rewritten post content.`;

    try {
        const client = getGenAI();
        const model = client.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini AI Error:", error);
        throw error;
    }
};

export const generatePostWithAI = async (topic: string): Promise<string> => {
    const prompt = `Act as an expert software engineer and thought leader. Write a high-quality, engaging LinkedIn post about the following topic: "${topic}".
  
  Requirements:
  1. Start with a hook that grabs attention.
  2. Provide real value or insights.
  3. Use professional yet conversational tone.
  4. Include subtle emojis.
  5. Use bullet points for readability.
  6. End with a question to drive engagement.
  7. Include 3-5 relevant hashtags.
  
  Respond ONLY with the post content.`;

    try {
        const client = getGenAI();
        const model = client.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini AI Error:", error);
        throw error;
    }
};
