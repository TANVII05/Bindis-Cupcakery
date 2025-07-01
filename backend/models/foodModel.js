import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
});

const foodModel = mongoose.models.food || mongoose.model("Food", foodSchema);

export default foodModel;

// filepath: /c:/Users/Tanvi/Downloads/project (3)/backend/models/foodModel.js
// import mongoose from "mongoose";
// import counterModel from "./counterModel.js";

// const foodSchema = new mongoose.Schema({
//     _id: {
//         type: Number,
//         required: true
//     },
//     name: {
//         type: String,
//         required: true
//     },
//     image: {
//         type: String,
//         required: true
//     },
//     price: {
//         type: Number,
//         required: true
//     },
//     category: {
//         type: String,
//         required: true
//     },
//     description: {
//         type: String,
//         required: true
//     }
// });

// foodSchema.pre('save', async function(next) {
//     if (this.isNew) {
//         const counter = await counterModel.findByIdAndUpdate(
//             { _id: 'foodId' },
//             { $inc: { seq: 1 } },
//             { new: true, upsert: true }
//         );
//         this._id = counter.seq;
//     }
//     next();
// });

// const foodModel = mongoose.models.food || mongoose.model("Food", foodSchema);

// export default foodModel;
