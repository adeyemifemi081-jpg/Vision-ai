
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.Gemini_API_kay;

const GEMINI_URL =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

app.get("/", (req, res) => {
    res.status(200).send(
        "VISION AI is running successfully!"
    );
});

app.get("/health", (req, res) => {
    res.json({
        status: "online",
        service: "VISION AI"
    });
});

app.post("/chat", async (req, res) => {
    try {
        const message = req.body.message;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                error: "Please enter a valid message."
            });
        }

        if (!API_KEY) {
            return res.status(500).json({
                error: "Gemini API key is missing."
            });
        }

        const history = Array.isArray(req.body.history)
            ? req.body.history.slice(-12)
            : [];

        const contents = history
            .filter(item =>
                item &&
                ["user", "model"].includes(item.role) &&
                Array.isArray(item.parts) &&
                item.parts.every(part =>
                    part && typeof part.text === "string"
                )
            )
            .map(item => ({
                role: item.role,
                parts: item.parts.map(part => ({
                    text: part.text
                }))
            }));

        contents.push({
            role: "user",
            parts: [{ text: message.trim() }]
        });

        const response = await fetch(GEMINI_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": API_KEY
            },
            body: JSON.stringify({
                systemInstruction: {
                    parts: [{
                        text: "You are VISION AI, an intelligent AI assistant created by the VISION AI technology ecosystem. Help users learn, create, solve problems and innovate. Communicate naturally, accurately and clearly. Use Google Search grounding when current information is needed. Never invent facts or pretend to know what you do not know."
                    }]
                },
                contents: contents,
                tools: [{
                    google_search: {}
                }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 2048
                }
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("Gemini API error:", data);

            return res.status(response.status).json({
                error: data.error?.message ||
                    "Gemini could not process your request."
            });
        }

        const reply = data.candidates?.[0]?.content?.parts
            ?.map(part => part.text || "")
            .join("")
            .trim();

        if (!reply) {
            return res.status(502).json({
                error: "Gemini returned an empty response."
            });
        }

        return res.json({
            reply: reply
        });

    } catch (error) {
        console.error("VISION AI server error:", error);

        return res.status(500).json({
            error: "VISION AI is temporarily unavailable."
        });
    }
});

app.listen(PORT, () => {
    console.log(
        "VISION AI server is running on port " + PORT
    );
});
