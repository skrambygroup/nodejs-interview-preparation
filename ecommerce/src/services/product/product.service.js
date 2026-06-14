import ProductModel from '../../models/product.model.js'
import ProductRepository from '../../repositories/product/product.repository.js'

export const createProduct = async (productData) => {
    return await ProductRepository.createProduct(productData)
}
export const updateProductById = async (productId, productData) => {
    return await ProductRepository.updateProductById(productId, productData)
}
export const deleteProductById = async (productId) => {
    return await ProductRepository.deleteProductById(productId)
}
export const readAllProducts = async () => {
    return await ProductRepository.readAllProducts()
}
export const readProductById = async (productId) => {
    return await ProductRepository.readProductById(productId)
}

const ProductService = {
    createProduct,
    updateProductById,
    deleteProductById,
    readAllProducts,
    readProductById
}

export default ProductService;