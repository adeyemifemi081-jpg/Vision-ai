

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("VISION AI is running successfully!");
});

app.post("/chat", async (req, res) => {
    try {
        const message = req.body.message;

        if (!message) {
            return res.status(400).json({
                error: "Please enter a message."
            });
        }

        const apiKey = process.env.Gemini_API_kay;

        if (!apiKey) {
            return res.status(500).json({
                error: "Gemini API key is missing."
            });
        }

        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey
                },
                body: JSON.stringify({
                    systemInstruction: {
                        parts: [{
                            text: "You are VISION AI, a helpful, intelligent AI assistant created by the VISION AI technology ecosystem. Communicate naturally, clearly and accurately. Help people learn, create, solve problems and innovate. Never pretend to know something you do not know."
                        }]
                    },
                    contents: [{
                        role: "user",
                        parts: [{ text: message }]
                    }],
                    tools: [{
                        google_search: {}
                    }],
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 2048
                    }
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Gemini error:", data);
            return res.status(500).json({
                error: data.error?.message || "Gemini connection failed."
            });
        }

        res.json({
            reply: data.candidates?.[0]?.content?.parts
                ?.map(part => part.text || "")
                .join("") || "No response received."
        });

    } catch (error) {
        console.error("VISION AI error:", error);

        res.status(500).json({
            error: "VISION AI is temporarily unavailable."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("VISION AI server is running on port " + PORT);
});


