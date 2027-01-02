

async function askVisionAI(message, conversationHistory = []) {
    const response = await fetch(
        "https://vision-ai-qmw6.onrender.com/chat",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message,
                history: conversationHistory.slice(0, -1)
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "AI connection failed");
    }

    return data.reply;
}
