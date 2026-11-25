import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import productRouter from "./src/routes/productRoutes.js";
import authRouter from "./src/routes/authRouter.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "API funcionando" });
}) 
app.use("/api/products", productRouter);
app.use("/api/auth", authRouter);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
})