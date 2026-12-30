
function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const message = input.value.trim();

    if (message === "") {
        return;
    }

    const userMessage = document.createElement("p");
    userMessage.textContent = "You: " + message;
    chatBox.appendChild(userMessage);

    const aiMessage = document.createElement("p");
    aiMessage.textContent = "VISION AI: Hello! I am your AI assistant. I am here to help you learn, create, solve problems and explore new ideas.";
    chatBox.appendChild(aiMessage);

    input.value = "";
}
