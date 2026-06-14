import CategoryService from "../../services/category/category.service.js"

export const createCategory = async (req, res) => {
     const categoryData = await CategoryService.createCategory(req.body)
     if(categoryData.status == 'success') {
         res.status(201).json(categoryData)
     } else {
         res.status(500).json(categoryData)
     }
}

export const updateCategoryById = async (req, res) => {
     const categoryId = req.params.categoryId
     const categoryData = await CategoryService.updateCategoryById(categoryId, req.body)
     if(categoryData.status == 'success') {
          res.status(200).json(categoryData)
     } else {
          res.status(500).json(categoryData)
     }
}

export const deleteCategoryById = async (req, res) => {
     const categoryId = req.params.categoryId
     const categoryData = await CategoryService.deleteCategoryById(categoryId)
     if(categoryData.status == 'success') {
          res.status(200).json(categoryData)
     } else {
          res.status(500).json(categoryData)
     }
}

export const readAllCategories = async (req, res) => {
     const categoryData = await CategoryService.readAllCategories()
     if(categoryData.status == 'success') {
          res.status(200).json(categoryData)
     } else {
          res.status(500).json(categoryData)
     }
}

export const readCategoryById = async (req, res) => {
     const categoryId = req.params.categoryId;
     const categoryData = await CategoryService.readCategoryById(categoryId)
     if(categoryData.status == 'success') {
          res.status(200).json(categoryData)
     } else {
          res.status(500).json(categoryData)
     }
}

const CategoryController = {
    createCategory,
    updateCategoryById,
    deleteCategoryById,
    readAllCategories,
    readCategoryById
}

export default CategoryController;