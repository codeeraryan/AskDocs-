const express = require("express");
const router = express.Router();
const multer = require("multer")
const upload = multer({ dest: '../data/pdfs/' })
// const fs = require("fs/promises");
const { PDFParse } = require("pdf-parse")
const { RecursiveCharacterTextSplitter } = require("@langchain/textsplitters");
const { generateEmbedding } = require("../services/embedding.services");
const { askLLM } = require("../services/llm.services");
const { makeOrGetClient } = require("../services/chroma.services");


// function cosineSimilarity(a, b) {
//     let dotProduct = 0;
//     let normA = 0;
//     let normB = 0;

//     for (let i = 0; i < a.length; i++) {
//         dotProduct += a[i] * b[i];
//         normA += a[i] * a[i];
//         normB += b[i] * b[i];
//     }

//     return (
//         dotProduct /
//         (Math.sqrt(normA) * Math.sqrt(normB))
//     );
// }



router.post("/ask", async (req, res) => {
    const { question } = req?.body;
    console.log(question);
    const questionEmbedding = await generateEmbedding(question);

    const collection = await makeOrGetClient();
    const result = await collection.query({
        queryEmbeddings: [questionEmbedding],
        nResults: 5
    });



    // const file = await fs.readFile(
    //     "./data/embeddings.json",
    //     "utf-8"
    // );

    // const chunks = JSON.parse(file);


    // const scoredChunks = chunks.map(chunk => ({
    //     text: chunk.text,
    //     score: cosineSimilarity(
    //         questionEmbedding,
    //         chunk.embedding
    //     )
    // }));

    // scoredChunks.sort(
    //     (a, b) => b.score - a.score
    // );

    // const SIMILARITY_THRESHOLD = 0.20;

    // const topChunks = scoredChunks
    //     .filter(chunk => chunk.score >= SIMILARITY_THRESHOLD)
    //     .slice(0, 5);

    // console.table(topChunks.map(x => ({
    //     score: x.score,
    //     text: x.text

    // })))

    //     const context = topChunks
    //         .map((chunk, index) =>
    //             `Chunk ${index + 1}
    // ${chunk.text}`)
    //         .join("\n\n----------------------\n\n");

    const context = result.documents[0].join("\n\n");

    console.log("conext hai: ", context);


    const prompt = `
    You are a Retrieval-Augmented Generation assistant.

    Answer ONLY using the provided context.

    Rules:
    - Never use outside knowledge.
    - Never infer missing facts.
    - Never invent names, dates, places, or events.
    - Never merge information about different people.
    - If the answer is not in the context, reply:
      "I don't know based on the provided context."

       If the question asks for a summary:

- Combine related information.
- Group events into meaningful categories when appropriate.
- Do not simply list every retrieved fact independently.
- Prefer fewer, more informative bullet points.

    Instructions:
    - Directly answer the user's question.
    - If the question asks for a summary, summarize only the information relevant to the question.
    - Ignore unrelated events.
    - Keep the answer concise.
    - Use bullet points only.

   

    Context:
    ${context}

    Question:
    ${question}

    Answer:
    `;

    const stream = await askLLM(prompt);

    res.setHeader("Content-Type", "text/plain");
    res.setHeader("Transfer-Encoding", "chunked");

    for await (const chunk of stream) {

        res.write(chunk.message.content);

    }

    res.end();

});


// let data = [];

router.post("/pdfUpload", upload.single('uploaded_file'), async (req, res) => {
    console.log(req.file);
    const parser = new PDFParse({ url: req.file.path });

    const result = await parser.getText();
    console.log("parsed: ", result.text);

    const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 500, chunkOverlap: 100 })

    const texts = await splitter.splitText(result.text)
    const collection = await makeOrGetClient();
    let i = 0;
    for (const text of texts) {
        const embedding = await generateEmbedding(text);
        const count = await collection.count();

        console.log("Total documents:", count);

        await collection.add({
            ids: [`chunk-${Date.now()}-${i}`],
            embeddings: [embedding],
            documents: [text]
        });

        i++;
        // data.push({
        //     text,
        //     embedding
        // });
    }

    // await fs.writeFile(
    //     "./data/embeddings.json",
    //     JSON.stringify(data, null, 2)

    // );
    res.send("ok")
})


module.exports = router;