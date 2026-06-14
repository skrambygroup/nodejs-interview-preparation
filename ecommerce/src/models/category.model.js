import mongoose, { Schema } from 'mongoose';

// Create the schema
const categorySchema = new Schema({
    categoryId: {
        type: String,
        unique: true,
        required: true
    },
    categoryName: {
        type: String,
        required: true
    }
})

// Create the model
const CategoryModel = mongoose.model('Category', categorySchema)
// export model
export default CategoryModel;