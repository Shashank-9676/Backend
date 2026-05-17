import mongoose from "mongoose";
export async function connectDB(uri) {
    try {
        await mongoose.connect(uri)
        console.log("Connected To DB")
    } catch (error) {
        console.error("Error connecting to MongoDB:", error)
        process.exit(1)
    }
}