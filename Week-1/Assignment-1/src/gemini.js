
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
const modelName = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing");
}

console.log("Gemini API key loaded:", Boolean(apiKey));
console.log("Gemini model:", modelName);

const ai = new GoogleGenAI({
    apiKey: apiKey
});

export async function generateReply(prompt) {
    try {
        const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt
        });

        console.log("Gemini request successful");

        return response.text;

    } catch (error) {
        console.error("========== GEMINI ERROR ==========");
        console.error("Message:", error.message);
        console.error("Status:", error.status);
        console.error("Code:", error.code);
        console.error("Full error:", error);
        console.error("==================================");

        throw error;
    }
}
