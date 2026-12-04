const express = require("express")
const { createProduct, getAllProduct, getOneProduct, updateProduct, deleteProduct } = require("../controllers/product.controller")
const { authenticateToken } = require("../middlewares/auth.middleware")
const authorizeAdmin = require("../middlewares/admin.middleware")
const upload = require("../utils/multer.util")
const validateBody = require("../middlewares/validation.middleware")
const router = express.Router()

router.post("/products", authenticateToken, authorizeAdmin, upload.array("images", 10), validateBody("createProduct"), createProduct)
router.get("/products", getAllProduct)
router.get("/products", getOneProduct)
router.put("/products", authenticateToken, authorizeAdmin, updateProduct)
router.delete("/products", authenticateToken, authorizeAdmin, deleteProduct)



module.exports = router
