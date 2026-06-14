import mongoose, { Schema } from 'mongoose';

// Create the schema
const productSchema = new Schema({
    productId: {
        type: String,
        unique: true,
        required: true
    },
    productName: {
        type: String,
        required: true
    },
    amount: {
        type: Number
    }
})

// Create the model
const ProductModel = mongoose.model('Product', productSchema)
// export model
export default ProductModel;