
import "dotenv/config";
import express from "express";
import { webcrypto } from "node:crypto";

// Compatibility fix for LangChain environments
// where global Web Crypto is not available.
if (!globalThis.crypto) {
    globalThis.crypto = webcrypto;
}

// Load the agent after the crypto compatibility setup.
const { generateHelpdeskResponse } = await import("./agent.js");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "AI University Helpdesk Agent is running"
    });
});

app.post("/helpdesk/chat", async (req, res) => {
    try {
        const { prompt } = req.body || {};

        if (
            typeof prompt !== "string" ||
            prompt.trim() === ""
        ) {
            return res.status(400).json({
                error: "Prompt is required and must be a non-empty string"
            });
        }

        const generatedText = await generateHelpdeskResponse(
            prompt.trim()
        );

        if (
            typeof generatedText !== "string" ||
            generatedText.trim() === ""
        ) {
            return res.status(502).json({
                error: "Unable to generate a helpdesk response"
            });
        }

        return res.status(200).json({
            response: generatedText.trim()
        });

    } catch (error) {
        console.error("Helpdesk error:", error);

        return res.status(502).json({
            error: "AI service is currently unavailable. Please try again later."
        });
    }
});

// Handle malformed JSON requests.
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            error: "Invalid JSON request body"
        });
    }

    next(err);
});

app.listen(PORT, () => {
    console.log(`AI University Helpdesk Agent running on port ${PORT}`);
});
