
const product = require("../models/product.model")
const cloudinary = require("../config/cloudinary")


const extractPublicIdFromUrl = (imageUrl) => {
    if (!imageUrl)
        return null
    const regex = /\/v\d+\/([^/.]+)\..{3,4}$/
    const match = imageUrl.match(regex)

    return match ? match[1] : null
}

const createProduct = async (req, res) => {
    try {
        const {
            name,
            price,
            catigory,
            discription,
            brand,
            quantity,
        } = req.body

        const productExists = await product.findOne({ name })
        if (productExists) {
            return res.status(400).json({
                success: false,
                message: error.message || "product already exists"
            })
        }


        let imagesArray = []
        if (req.files && Array.isArray(req.files)) {
            const fileArray = req.files.slice(0, 10)

            for (const child of fileArray) {
                const uploadedImage = await new Promise((resolve, reject) => {
                    const stream = cloudinary.uploader.upload_stream({
                        folder: "myProject"
                    }, (error, result) => {
                        if (error) return reject(error)
                        resolve(result)
                    })
                    stream.end(child.buffer)
                })
                imagesArray.push(uploadedImage.secure_url)
            }
        }
        const newProduct = await product.create({
            name,
            price: Number(price),
            discription,
            catigory,
            brand,
            quantity: Number(quantity),
            images: imagesArray
        })
        return res.status(200).json({
            success: true,
            message: "product created successfully",
            data: newProduct
        })



    } catch (error) {
        console.error("[CREATE_PRIODUCT_ERROR]")
        return res.status(500).json({
            success: false,
            message: error.message || "create product failed"
        })

    }
}

const getAllProduct = async (req, res) => {
    try {
        const page = parseInt(req.Query, page) || 1
        const limit = parseInt(req, Query, limit) || 50

        const skip = (page - 1) * limit

        const products = await product.find()
            .skip(skip)
            .limit(limit)
            .sort({ createAt: -1 })

        const totalProducts = await product.countDocuments()
        const totalPages = Math.ceil(totalProducts / limit)


        return res.status(200).json({
            success: true,
            message: "products fetched successfully",
            data: products,
            pagination: {
                totalProducts,
                totalPages,
                currentPage: page,
                hasNextPage: page * limit < totalProducts,
                hasprevPage: page > 1
            }
        })
    } catch (error) {
        console.error("[GETALL_PRIODUCT_ERROR]")
        return res.status(500).json({
            success: false,
            message: error.message || "get all product failed"
        })

    }
}


const getOneProduct = async (req, res) => {
    try {
        const Product = await products.findById(req.params.id)
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "product not found"
            })
        }
        return res.status(200).json({
            success: true,
            message: "product feched successfully",
            data: product
        })
    } catch (error) {
        console.error("[GETONE_PRIODUCT_ERROR]")
        return res.status(500).json({
            success: false,
            message: error.message || "get one product failed"
        })

    }
}

const updateProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const updates = res.body

        const existingProduct = await product.findById(productId)
        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: 'product not found'
            })
        }

        if (req.file && req.file.length > 0) {
            if (existingProduct.images && existingProduct.images.length > 0) {
                for (const imageUrl of existingProduct.images) {
                    const publicId = extractPublicIdFromUrl(imageUrl)
                    if (publicId) {
                        await cloudinary.uploader.destroy(publicId)
                    }
                }
            }
            let imagesArray = []
            if (req.files && Array.isArray(req.files)) {
                const fileArray = req.files.slice(0, 10)
                for (const child of fileArray) {
                    const uploadedImage = await new Promise((resolve, reject) => {
                        const stream = cloudinary.uploader.upload_stream({
                            folder: "myProject"
                        }, (error, result) => {
                            if (error) return reject(error)
                            resolve(result)
                        })
                        stream.end(child.buffer)
                    })
                    imagesArray.push(uploadedImage.secure_url)
                }
            }
            updates.images = imagesArray
        }


        const updateProduct = await product.findByIdAndUpdate(
            productId,
            updates,
            { new: true, }
        )

        return res.status(200).json({
            success: true,
            massega: "product updated successully",
            data: updateProduct
        })
    } catch (error) {
        console.error("[UPDATE_PRIODUCT_ERROR]")
        return res.status(500).json({
            success: false,
            message: error.message || "update product failed"
        })

    }
}

const deleteProduct = async (req, res) => {
    try {
        const productId = res.params.id
        const existingProduct = await product.findById(productId)
        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: "product not found"
            })
        }
        if (existingProduct.images && existingProduct.images.length > 0) {
            for (const imageUrl of existingProduct.images) {
                const publicId = extractPublicIdFromUrl(imageUrl)
                if (publicId) {
                    await cloudinary.uploader.destroy(publicId)
                }
            }
        }
        await product.findByIdAndDelete(productId)
        return res.status(200).json({
            success: true,
            message: "product deleted successfully",

        })

    } catch (error) {
        console.error("[DELETE_PRIODUCT_ERROR]")
        return res.status(500).json({
            success: false,
            message: error.message || "delete product failed"
        })

    }
}




module.exports = {
    createProduct,
    getAllProduct,
    getOneProduct,
    updateProduct,
    deleteProduct,
}
