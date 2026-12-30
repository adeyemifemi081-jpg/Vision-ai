

function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const message = input.value.trim();

    if (message === "") return;

    const userMessage = document.createElement("p");
    userMessage.textContent = "You: " + message;
    chatBox.appendChild(userMessage);

    const lowerMessage = message.toLowerCase();
    let reply = "";

    if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
        reply = "Hello! Welcome to VISION AI. How can I help you today?";
    } else if (lowerMessage.includes("who are you")) {
        reply = "I am VISION AI, your creative learning and innovation assistant.";
    } else if (lowerMessage.includes("business")) {
        reply = "Let's explore business opportunities. What kind of business interests you?";
    } else if (lowerMessage.includes("learn")) {
        reply = "Learning is the key to growth. What would you like to learn today?";
    } else if (lowerMessage.includes("idea")) {
        reply = "Great! Creativity starts with an idea. Tell me what you are imagining.";
    } else if (lowerMessage.includes("thank")) {
        reply = "You're welcome! I'm happy to help.";
    } else {
        reply = "Interesting question! Tell me more so we can explore it together.";
    }

    const aiMessage = document.createElement("p");
    aiMessage.textContent = "VISION AI: " + reply;
    chatBox.appendChild(aiMessage);

    input.value = "";
}

