import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: Array, required : true},
    price: {type: Number, required: true},
    OfferPrice : {type: Array, required: true},
    image : {type: Number, required: true},
    category : {type: Array, required: true},
    inStock: {type: Boolean, default: true},
},{timestamps: true})

const Products = mongoose.models.product || mongoose.model('product', productSchema)

export default Products