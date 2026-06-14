import mongoose from "mongoose";

// Database Connection
export const mongodbConnect = () => {
    mongoose.connect(process.env.MONGO_URI)
            .then(() => {
                console.log('MongoDB connection extsablished successfully!');
            })
            .catch((error) => {
                console.error('Error to establish mongodb connection', error)
            })
}
