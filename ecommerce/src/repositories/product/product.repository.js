import ProductModel from '../../models/product.model.js'

export const createProduct = async (productData) => {
    try {
        const productModel = new ProductModel({
            productId: productData.productId,
            productName: productData.productName,
            amount: productData.amount
        });

        // Create Product in DB
        const productResponse = await productModel.save();
        return {
            status: 'success',
            message: 'Product created',
            data: {
                _id: productResponse._id,
                productId: productResponse.productId
            }
        }
    } catch(error) {
        console.error('Error creating product: ', error)
        return {
            status: 'error',
            message: error
        }
    }
}
export const updateProductById = async (productId, productData) => {
    try {
        const updateProductData = {}
        Object.keys(productData)
            .forEach((key, index) => {
                updateProductData[key] = productData[key]
            });
        const updatedProduct = await ProductModel.findOneAndUpdate({ productId}, {"$set": updateProductData}, { new: true });
        return {
            status: 'success',
            messsage: `Product ${productId} updated`,
            data: {
                updatedProduct
            }
        }
    } catch(error) {
        console.error(`Error updating product: ${productId}: `, error)
        return {
            status: 'error',
            message: error
        }
    }
}
export const deleteProductById = async (productId) => {
    try {
        const deletedProduct = await ProductModel.findOneAndDelete({ productId })
        return {
            status: 'success',
            message: `Product ${productId} deleted`
        }
    } catch(error) {
        console.error(`Error deleted product: ${productId}: `, error)
        return {
            status: 'error',
            message: error
        }
    }
}
export const readAllProducts = async () => {
    try {
        const products = await ProductModel.find()
        return {
            status: 'success',
            message: 'All products retrieved',
            data: {
                products
            }
        }
    } catch (error) {
        console.error(`Error to read products: `, error)
        return {
            status: 'error',
            message: error
        }
    }
}
export const readProductById = async (productId) => {
    try {
        const product = await ProductModel.findOne({ productId })
        return {
            status: 'success',
            message: 'Product retrieved',
            data: {
                product
            }
        }
    } catch (error) {
        console.error(`Error to read product by Id ${productId}: `, error)
        return {
            status: 'error',
            message: error
        }
    }
}

const ProductRepository = {
    createProduct,
    updateProductById,
    deleteProductById,
    readAllProducts,
    readProductById
}

export default ProductRepository;