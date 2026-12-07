
import "dotenv/config";

import express from "express";
import { webcrypto } from "node:crypto";

// Node.js crypto compatibility fix.
if (!globalThis.crypto) {
    globalThis.crypto = webcrypto;
}

// Import agent after initializing crypto.
const { generateShoppingResponse } =
    await import("./agent.js");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

// Home route.
app.get("/", (req, res) => {
    res.status(200).json({
        message:
            "AI Shopping Advisor and Market Comparison Agent is running"
    });
});

// Shopping assistant API.
app.post("/shopping/chat", async (req, res) => {
    try {
        const { prompt } = req.body || {};

        // Validate user input.
        if (
            typeof prompt !== "string" ||
            prompt.trim() === ""
        ) {
            return res.status(400).json({
                error:
                    "Prompt is required and must be a non-empty string."
            });
        }

        console.log("\n[USER PROMPT]", prompt.trim());

        // Generate AI shopping response.
        const response = await generateShoppingResponse(
            prompt.trim()
        );

        if (
            typeof response !== "string" ||
            response.trim() === ""
        ) {
            return res.status(502).json({
                error:
                    "Unable to generate a shopping response."
            });
        }

        return res.status(200).json({
            response: response.trim()
        });

    } catch (error) {
        console.error("Shopping assistant error:", error);

        return res.status(502).json({
            error:
                "AI service is currently unavailable. Please try again later."
        });
    }
});

// Handle invalid JSON.
app.use((err, req, res, next) => {
    if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        "body" in err
    ) {
        return res.status(400).json({
            error: "Invalid JSON request body."
        });
    }

    next(err);
});

// Start server.
app.listen(PORT, () => {
    console.log(
        `AI Shopping Advisor running on port ${PORT}`
    );
});
