const ollama = require("ollama").default;

async function askLLM(prompt) {
    return await ollama.chat({
        model: "gemma3",
        messages: [
            {
                role: "user",
                content: prompt
            }
        ],
        stream: true,
    });


}

module.exports = {
    askLLM
};