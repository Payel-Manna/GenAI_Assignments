
import "dotenv/config";
import { ChatGoogle } from "@langchain/google/node";

const apiKey = process.env.GOOGLE_API_KEY;
const modelName = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

if (!apiKey) {
    throw new Error("GOOGLE_API_KEY is missing from .env");
}

// Initialize the Gemini model only once.
// Reuse this client for every interview evaluation.
export const llm = new ChatGoogle({
    apiKey,
    model: modelName,
    maxRetries: 1
});

console.log("Gemini model configured:", modelName);

export async function generateEvaluation(prompt) {
    const aiMessage = await llm.invoke(prompt);

    // LangChain returns an AI message, not a plain string.
    return aiMessage.text;
}
