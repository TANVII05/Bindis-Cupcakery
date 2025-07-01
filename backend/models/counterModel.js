// filepath: /c:/Users/Tanvi/Downloads/project (3)/backend/models/counterModel.js
import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    seq: {
        type: Number,
        default: 0
    }
});

const counterModel = mongoose.models.counter || mongoose.model("Counter", counterSchema);

export default counterModel;