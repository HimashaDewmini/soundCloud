const express = require('express');
const router = express.Router();
const {
    getUsers,
    addUser,
    getUserById,
    getUserByEmail,
    updateUser,
    deleteUser
} = require('../controllers/userController');

// Main routes
router.get('/', getUsers); // GET /api/users
router.post('/', addUser); // POST /api/users
router.get('/:id', getUserById); // GET /api/users/:id
router.get('/email/:email', getUserByEmail); // GET /api/users/email/:email
router.put('/:id', updateUser); // PUT /api/users/:id
router.delete('/:id', deleteUser); // DELETE /api/users/:id

module.exports = router;
