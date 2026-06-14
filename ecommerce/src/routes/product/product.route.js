import express from "express";
import ProductController from "../../controllers/product/product.controller.js";

const productRouter = express.Router()

// http://127.0.0.1:8080/products

// POST - /
productRouter.post('/', ProductController.createProduct)

// PUT - /:productId
productRouter.put('/:productId', ProductController.updateProductById)

// DELETE - /:productId
productRouter.delete('/:productId', ProductController.deleteProductById)

// GET - /
productRouter.get('/', ProductController.readAllProducts)

// GET - /:productId
productRouter.get('/:productId', ProductController.readProductById)

export default productRouter;