const express = require('express');
const Product = require('../models/product');

const router = express.Router();

// POST: Add a new product
// http://localhost:3000/products

router.post('/', async (req, res) => {
    try {
        // Check if request body exists
        if (!req.body) {
            return res.status(400).json({
                message: "Product details are required"
            });
        }

        // Get data from request body
        const { title, price, image, description } = req.body;

        // Validate required fields
        if (!title || !price) {
            return res.status(400).json({
                message: "Title and Price are required"
            });
        }

        // Create product object
        const product = new Product({
            title,
            price,
            image,
            description
        });

        // Save to MongoDB
        await product.save();

        // Send success response
        res.status(201).json({
            message: "Product added successfully",
            product: product
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

module.exports = router;