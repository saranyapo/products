const express = require('express');
const Category = require('../models/category');

const router = express.Router();


// GET all categories
router.get('/', async (req, res) => {
    try {
        const categories = await Category.find();
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// GET category by ID
router.get('/:id', async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.status(200).json(category);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// POST new category
router.post('/', async (req, res) => {
    try {

        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        const category = new Category({
            title,
            description
        });

        await category.save();

        res.status(201).json({
            message: "Category added successfully",
            category
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// PUT update category
router.put('/:id', async (req, res) => {
    try {

        const updatedCategory = await Category.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedCategory) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.status(200).json({
            message: "Category updated successfully",
            updatedCategory
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// DELETE category
router.delete('/:id', async (req, res) => {
    try {

        const deletedCategory = await Category.findByIdAndDelete(req.params.id);

        if (!deletedCategory) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.status(200).json({
            message: "Category deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;