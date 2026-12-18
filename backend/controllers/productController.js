import Product from "../model/productModel.js";
import cloudinary from "../config/cloudinary.js";

export const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ messgae: "Server Error loading products" });
    }
}

export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ messgae: "Product Not Found" })
        }
    } catch (error) {
        res.status(500).json({ message: "Server Error" })
    }
}

export const createProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;
        let imageURL = '';
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            imageURL = result.secure_url;
        }

        const product = new Product({
            name,
            description,
            price,
            category,
            stock,
            imageURL
        });
        const savedProduct = await product.save();
        return res.status(201).json(savedProduct)

    } catch (error) {
        return res.status(500).json({message:"Error in create prod", error : error.message});
    }
}

export const  updateProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;
        const product = await Product.findById(req.params.id);
        if (product) {
            product.name = name || product.name;
            product.description = description || product.description;
            product.price = price || product.price;
            product.category = category || product.category;
            product.stock = stock || product.stock;

            if (req.file) {
                const result = await cloudinary.uploader.upload(req.file.path);
                console.log(result);
                product.imageURL = result.secure_url;
            }
            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ messgae: "Product Not Found" });
        }
    } catch (error) {
        res.status(500).json({messgae:"Server Error in updating Product"});
    }
}

export const deleteProduct = async(req,res)=>{
    try {
        const product = await Product.findById(req.params.id);
        if(product){
            await product.deleteOne();
            return res.json({message:"Product Removed"});
        }else {
            return res.status(404).json({message:"Product Not Found"});
        }
    } catch (error) {
        return res.status(500).json({message:"Server Error"});      
    }
}