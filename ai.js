
async function askVisionAI(message) {
    const response = await fetch(
        "https://YOUR-RENDER-SERVICE.onrender.com/chat",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "AI connection failed");
    }

    return data.reply;
}
