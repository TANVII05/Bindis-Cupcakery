import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true,unique:true },
    cartData: {type:Object,default:{}}
},{minimize:false});

const userModel = mongoose.model.user || mongoose.model("users", userSchema);
export default userModel;