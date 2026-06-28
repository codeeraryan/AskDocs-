const { pipeline } = require("@xenova/transformers");

let embedder;

async function initializeEmbeddingModel() {
    if (!embedder) {
        embedder = await pipeline(
            "feature-extraction",
            "Xenova/all-MiniLM-L6-v2"
        );
        console.log("Embedding model loaded");
    }
}

async function generateEmbedding(text) {
    const output = await embedder(text, {
        pooling: "mean",
        normalize: true
    });

    return Array.from(output.data);
}

module.exports = {
    initializeEmbeddingModel,
    generateEmbedding
};