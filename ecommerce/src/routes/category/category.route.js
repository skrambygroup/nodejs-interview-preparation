import express from "express";
import CategoryController from "../../controllers/category/category.controller.js";

const categoryRouter = express.Router()

// http://127.0.0.1:8080/categories

// POST - /
categoryRouter.post('/', CategoryController.createCategory)

// PUT - /:categoryId
categoryRouter.put('/:categoryId', CategoryController.updateCategoryById)

// DELETE - /:categoryId
categoryRouter.delete('/:categoryId', CategoryController.deleteCategoryById)

// GET - /
categoryRouter.get('/', CategoryController.readAllCategories)

// GET - /:categoryId
categoryRouter.get('/:categoryId', CategoryController.readCategoryById)

export default categoryRouter;