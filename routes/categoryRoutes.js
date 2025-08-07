const express = require('express');
const router = express.Router();

const {
    getCategories,
    getCategoryById,
    addCategory,
    updateCategory,
    deleteCategory
} = require('../controllers/categoryController');

// Routes
router.get('/', getCategories);             // GET /api/categories
router.get('/:id', getCategoryById);        // GET /api/categories/:id
router.post('/', addCategory);              // POST /api/categories
router.put('/:id', updateCategory);         // PUT /api/categories/:id
router.delete('/:id', deleteCategory);      // DELETE (soft) /api/categories/:id

module.exports = router;
