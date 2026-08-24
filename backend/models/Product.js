import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {type:String, required:true},
    description: {type:String, required:true},
    price: {type:Number, required:true, min:0},
    stock: {type:Number, required:true, min:0},
    category: {type:String, required:true},
    avgRating: {type:Number, default:0},
    numReviews: {type:Number, default:0}
}, {timestamps:true});

// create text index for full-text search capability
productSchema.index({name: 'text', description: 'text'});

export default mongoose.model("Product", productSchema);