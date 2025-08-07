// routes/packageFeatureRoutes.js
const express = require('express');
const router = express.Router();
const {
    createFeature,
    getFeatures,
    getFeatureById,
    updateFeature,
    deleteFeature
} = require('../controllers/packageFeatureController');

// POST /api/features
router.post('/', createFeature);

// GET /api/features
router.get('/', getFeatures);

// GET /api/features/:id
router.get('/:id', getFeatureById);

// PUT /api/features/:id
router.put('/:id', updateFeature);

// DELETE /api/features/:id
router.delete('/:id', deleteFeature);

module.exports = router;
