const express = require('express');
const router = express.Router();

const {
  createSystemInfo,
  getSystemInfos,
  getSystemInfoById,
  updateSystemInfo,
  deleteSystemInfo
} = require('../controllers/systemInfoController');

router.post('/', createSystemInfo);             // Create
router.get('/', getSystemInfos);                // Get all
router.get('/:id', getSystemInfoById);          // Get by ID
router.put('/:id', updateSystemInfo);           // Update
router.delete('/:id', deleteSystemInfo);        // Delete

module.exports = router;
