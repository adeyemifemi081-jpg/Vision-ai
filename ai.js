
async function askVisionAI(message) {

    const response = await fetch(
        "https://api.openai.com/v1/responses",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "gpt-4.1-mini",
                input: message
            })
        }
    );

    if (!response.ok) {
        throw new Error("AI connection failed");
    }

    const data = await response.json();

    return data.output
        .flatMap(item => item.content || [])
        .filter(item => item.type === "output_text")
        .map(item => item.text)
        .join("\n");
}
