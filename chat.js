



let conversationHistory = [];

async function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const message = input.value.trim();

    if (!message) return;

    const userMessage = document.createElement("p");
    userMessage.textContent = "You: " + message;
    chatBox.appendChild(userMessage);

    input.value = "";

    conversationHistory.push({
        role: "user",
        parts: [{ text: message }]
    });

    const aiMessage = document.createElement("p");
    aiMessage.textContent = "VISION AI: Thinking...";
    chatBox.appendChild(aiMessage);

    try {
        const reply = await askVisionAI(
            message,
            conversationHistory
        );

        aiMessage.textContent = "VISION AI: " + reply;

        conversationHistory.push({
            role: "model",
            parts: [{ text: reply }]
        });

    } catch (error) {
        console.error("VISION AI error:", error);

        aiMessage.textContent =
            "VISION AI: " + error.message;

        conversationHistory.pop();
    }
}
