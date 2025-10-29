//src/index.ts
import express from "express";
const app = express();
app.get("/", (_req, res) => {
    res.send("Welcome to Express + TS");
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`App running on port ${PORT}`);
});
