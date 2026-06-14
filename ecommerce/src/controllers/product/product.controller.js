import ProductService from "../../services/product/product.service.js"

export const createProduct = async (req, res) => {
     const productData = await ProductService.createProduct(req.body)
     if(productData.status == 'success') {
         res.status(201).json(productData)
     } else {
         res.status(500).json(productData)
     }
}

export const updateProductById = async (req, res) => {
     const productId = req.params.productId
     const productData = await ProductService.updateProductById(productId, req.body)
     if(productData.status == 'success') {
          res.status(200).json(productData)
     } else {
          res.status(500).json(productData)
     }
}

export const deleteProductById = async (req, res) => {
     const productId = req.params.productId
     const productData = await ProductService.deleteProductById(productId)
     if(productData.status == 'success') {
          res.status(200).json(productData)
     } else {
          res.status(500).json(productData)
     }
}

export const readAllProducts = async (req, res) => {
     if(process.env.allProducts) {
          res.status(200).json(JSON.parse(process.env.allProducts))
     }
     const productData = await ProductService.readAllProducts()
     if(productData.status == 'success') {
          process.env.allProducts = JSON.stringify(productData)
          res.status(200).json(productData)
     } else {
          res.status(500).json(productData)
     }
}

export const readProductById = async (req, res) => {
     const productId = req.params.productId;
     const productData = await ProductService.readProductById(productId)
     if(productData.status == 'success') {
          res.status(200).json(productData)
     } else {
          res.status(500).json(productData)
     }
}

const ProductController = {
    createProduct,
    updateProductById,
    deleteProductById,
    readAllProducts,
    readProductById
}

export default ProductController;