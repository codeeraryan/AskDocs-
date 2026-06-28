const { ChromaClient } = require("chromadb");

const client = new ChromaClient({
    path: "http://localhost:8000"
});

let collection;

async function makeOrGetClient() {
    if (!collection) {
        collection = await client.getOrCreateCollection({
            name: "documents"
        });
    }
    return collection;
}

module.exports = { makeOrGetClient };