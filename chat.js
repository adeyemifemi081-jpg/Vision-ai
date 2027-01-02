


async function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const message = input.value.trim();

    if (!message) return;

    const userMessage = document.createElement("p");
    userMessage.textContent = "You: " + message;
    chatBox.appendChild(userMessage);

    input.value = "";

    const aiMessage = document.createElement("p");
    aiMessage.textContent = "VISION AI: Thinking...";
    chatBox.appendChild(aiMessage);

    try {
        const reply = await askVisionAI(message);
        aiMessage.textContent = "VISION AI: " + reply;
    } catch (error) {
    aiMessage.textContent =
        "VISION AI: I cannot connect right now. Please try again later.";
    }
        aiMessage.textContent =
            "VISION AI: I cannot connect right now. Please try again later.";
    }
}

