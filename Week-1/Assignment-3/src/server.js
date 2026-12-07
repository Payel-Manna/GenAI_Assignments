import "dotenv/config";
import express from "express";
import { webcrypto } from "node:crypto";

// Make Web Crypto available globally for LangChain.
if (!globalThis.crypto) {
    globalThis.crypto = webcrypto;
}

// Import the agent only after setting global crypto.
const {
    researchCareer,
    generateCareerAnalysis
} = await import("./agent.js");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "AI Career Research Assistant is running"
    });
});

app.post("/career/analyze", async (req, res) => {
    try {
        const body = req.body;

        if (
            !body ||
            typeof body !== "object" ||
            Array.isArray(body)
        ) {
            return res.status(400).json({
                error: "Request body must be a JSON object"
            });
        }

        // Validate required string fields.
        const requiredFields = [
            "targetRole",
            "experienceLevel",
            "location"
        ];

        for (const field of requiredFields) {
            if (
                typeof body[field] !== "string" ||
                body[field].trim() === ""
            ) {
                return res.status(400).json({
                    error: `${field} is required and must be a non-empty string`
                });
            }
        }

        // currentSkills must be an array of strings.
        // An empty array is allowed for beginners.
        if (
            !Array.isArray(body.currentSkills) ||
            !body.currentSkills.every(
                skill =>
                    typeof skill === "string" &&
                    skill.trim() !== ""
            )
        ) {
            return res.status(400).json({
                error: "currentSkills must be an array of non-empty strings"
            });
        }

        // Optional bonus: validate weeksAvailable.
        if (
            body.weeksAvailable !== undefined &&
            (
                !Number.isInteger(body.weeksAvailable) ||
                body.weeksAvailable < 1 ||
                body.weeksAvailable > 52
            )
        ) {
            return res.status(400).json({
                error: "weeksAvailable must be an integer between 1 and 52"
            });
        }

        const profile = {
            targetRole: body.targetRole.trim(),
            currentSkills: body.currentSkills.map(skill => skill.trim()),
            experienceLevel: body.experienceLevel.trim(),
            location: body.location.trim(),
            weeksAvailable: body.weeksAvailable || 4
        };

        // Step 1: Research current market requirements.
        let researchEvidence;

        try {
            researchEvidence = await researchCareer(profile);
        } catch (searchError) {
            console.error("Tavily search error:", searchError);

            return res.status(502).json({
                error: "Career research is currently unavailable because the search service failed. No market analysis was generated."
            });
        }

        // Step 2: Ask the agent to analyze the retrieved evidence.
        const generatedText = await generateCareerAnalysis(
            profile,
            researchEvidence
        );

        if (
            typeof generatedText !== "string" ||
            generatedText.trim() === ""
        ) {
            return res.status(502).json({
                error: "Unable to generate career analysis"
            });
        }

        return res.status(200).json({
            response: generatedText.trim()
        });

    } catch (error) {
        console.error("Career analysis error:", error);

        return res.status(502).json({
            error: "AI service is currently unavailable. Please try again later."
        });
    }
});

// Handle malformed JSON.
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            error: "Invalid JSON request body"
        });
    }

    next(err);
});

app.listen(PORT, () => {
    console.log(`AI Career Research Assistant running on port ${PORT}`);
});
