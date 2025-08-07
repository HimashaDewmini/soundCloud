const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

// POST
router.post('/', contactController.createContact);

// GET
router.get('/', contactController.getAllContacts);
router.get('/:id', contactController.getContactById);
router.get('/email/:email', contactController.getContactByEmail);

// PUT (update)
router.put('/:id', contactController.updateContact);
router.put('/email/:email', contactController.updateContactByEmail);

// DELETE (soft delete)
router.delete('/:id', contactController.deleteContact);
router.delete('/email/:email', contactController.deleteContactByEmail);

module.exports = router;
