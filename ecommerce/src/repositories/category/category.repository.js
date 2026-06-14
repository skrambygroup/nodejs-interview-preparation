import CategoryModel from '../../models/category.model.js'

export const createCategory = async (categoryData) => {
    try {
        const categoryModel = new CategoryModel({
            categoryId: categoryData.categoryId,
            categoryName: categoryData.categoryName
        });

        // Create Category in DB
        const categoryResponse = await categoryModel.save();
        return {
            status: 'success',
            message: 'Category created',
            data: {
                _id: categoryResponse._id,
                categoryId: categoryResponse.categoryId
            }
        }
    } catch(error) {
        console.error('Error creating category: ', error)
        return {
            status: 'error',
            message: error
        }
    }
}
export const updateCategoryById = async (categoryId, categoryData) => {
    try {
        const updateCategoryData = {}
        Object.keys(categoryData)
            .forEach((key, index) => {
                updateCategoryData[key] = categoryData[key]
            });
        const updatedCategory = await CategoryModel.findOneAndUpdate({ categoryId}, {"$set": updateCategoryData}, { new: true });
        return {
            status: 'success',
            messsage: `Category ${categoryId} updated`,
            data: {
                updatedCategory
            }
        }
    } catch(error) {
        console.error(`Error updating category: ${categoryId}: `, error)
        return {
            status: 'error',
            message: error
        }
    }
}
export const deleteCategoryById = async (categoryId) => {
    try {
        const deletedCategory = await CategoryModel.findOneAndDelete({ categoryId })
        return {
            status: 'success',
            message: `Category ${categoryId} deleted`
        }
    } catch(error) {
        console.error(`Error deleted category: ${categoryId}: `, error)
        return {
            status: 'error',
            message: error
        }
    }
}
export const readAllCategories = async () => {
    try {
        const categories = await CategoryModel.find()
        return {
            status: 'success',
            message: 'All categories retrieved',
            data: {
                categories
            }
        }
    } catch (error) {
        console.error(`Error to read categories: `, error)
        return {
            status: 'error',
            message: error
        }
    }
}
export const readCategoryById = async (categoryId) => {
    try {
        const category = await CategoryModel.findOne({ categoryId })
        return {
            status: 'success',
            message: 'Category retrieved',
            data: {
                category
            }
        }
    } catch (error) {
        console.error(`Error to read category by Id ${categoryId}: `, error)
        return {
            status: 'error',
            message: error
        }
    }
}

const CategoryRepository = {
    createCategory,
    updateCategoryById,
    deleteCategoryById,
    readAllCategories,
    readCategoryById
}

export default CategoryRepository;