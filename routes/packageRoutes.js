const express = require('express');
const router = express.Router();
const {
  createPackage,
  getPackages,
  getPackageById,
  updatePackage,
  deletePackage,
} = require('../controllers/packageController');

router.post('/', createPackage);            // Create a new package
router.get('/', getPackages);              // Get all packages
router.get('/:id', getPackageById);        // Get a package by ID
router.put('/:id', updatePackage);         // Update a package
router.delete('/:id', deletePackage);      // Delete a package

module.exports = router;
