const express = require("express");
const { initializeEmbeddingModel } = require("./services/embedding.services")
const uploadRoute = require("./routes/upload.route")
const app = express();


app.use(express.json());



app.use("/api/v1", uploadRoute)


async function startServer() {
    await initializeEmbeddingModel();
    app.listen(3000, () => {
        console.log("server running");

    })
}

startServer()
