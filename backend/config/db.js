import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://bindiscupcakery:xL2KtWvExLDmAycp@cluster0.uzlgi.mongodb.net/bindi_cupcakery').then(() => console.log("Connected to MongoDB"));   
}