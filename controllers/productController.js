import Product from "../model/Product.js";



export const createProduct = async (req, res) => {
    try {

       
        const { name, desc, price, status } = req.body;

        
        const product = await Product.create({
            name,
            desc,
            price,
            status
        });

       
        res.status(201).json({
            message: "Product created successfully",
            product: product
        });

    } catch (error) {

        res.status(500).json({
            message: "Error creating the product",
            error: error.message
        });

    }
};



export const getAllProducts = async (req, res) => {
    try {

  
        const products = await Product.find();

      
        res.status(200).json({
            message: "Products fetched successfully",
            products: products
        });

    } catch (error) {

        res.status(500).json({
            message: "Error getting all products",
            error: error.message
        });

    }
};



export const getProduct = async (req, res) => {
    try {

       
        const id = req.params.id;

        
        const product = await Product.findById(id);

        
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

       
        res.status(200).json({
            message: "Product found",
            product: product
        });

    } catch (error) {

        res.status(500).json({
            message: "Error getting the product",
            error: error.message
        });

    }
};



export const deleteProduct = async (req, res) => {
    try {

        
        const id = req.params.id;

       
        const product = await Product.findByIdAndDelete(id);

        
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

      
        res.status(200).json({
            message: "Product deleted successfully",
            product: product
        });

    } catch (error) {

        res.status(500).json({
            message: "Error deleting the product",
            error: error.message
        });

    }
};



export const updateProduct = async (req, res) => {
    try {

       
        const id = req.params.id;

        
        const { name, desc, price, status } = req.body;

        
        const product = await Product.findByIdAndUpdate(
            id,
            {
                name,
                desc,
                price,
                status
            },
            {
                new: true,
                runValidators: true
            }
        );

        
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

     
        res.status(200).json({
            message: "Product updated successfully",
            product: product
        });

    } catch (error) {

        res.status(500).json({
            message: "Error updating the product",
            error: error.message
        });

    }
};