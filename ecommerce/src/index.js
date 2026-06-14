import express from "express";
import { mongodbConnect } from "./config/mongo-db.js";
import productRouter from './routes/product/product.route.js';
import categoryRouter from "./routes/category/category.route.js";

// create express app
const app = express()

app.use(express.json())

// GET - http://127.0.0.1:8080/health
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Server Health is OK...!'
    })
})

// http://127.0.0.1:8080/products
app.use("/products", productRouter);

// http://127.0.0.1:8080/categories
app.use("/categories", categoryRouter);

mongodbConnect()

// Start server to listen the requests
const PORT = 8080;
app.listen(PORT, () => {
    console.log(`Server listing on PORT ${PORT}`)
})