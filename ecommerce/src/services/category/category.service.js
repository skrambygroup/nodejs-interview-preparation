import CategoryModel from '../../models/category.model.js'
import CategoryRepository from '../../repositories/category/category.repository.js'

export const createCategory = async (categoryData) => {
    return await CategoryRepository.createCategory(categoryData)
}
export const updateCategoryById = async (categoryId, categoryData) => {
    return await CategoryRepository.updateCategoryById(categoryId, categoryData)
}
export const deleteCategoryById = async (categoryId) => {
    return await CategoryRepository.deleteCategoryById(categoryId)
}
export const readAllCategories = async () => {
    return await CategoryRepository.readAllCategories()
}
export const readCategoryById = async (categoryId) => {
    return await CategoryRepository.readCategoryById(categoryId)
}

const CategoryService = {
    createCategory,
    updateCategoryById,
    deleteCategoryById,
    readAllCategories,
    readCategoryById
}

export default CategoryService;