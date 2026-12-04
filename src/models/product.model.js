


const mongoose = require("mongoose")



const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        brand: {
            type: String,
            required: true,
            trim: true,


        },
        catigory: {
            type: String,
            required: true,


        },
        price: {
            type: Number,
            required: true,

        },
        discription: {
            type: String,
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
        },
        images: [{
            type: String,
            required: true,
        }]

    }, { timestamps: true })

module.exports = mongoose.model("products", productSchema);
