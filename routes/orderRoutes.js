const express = require('express');
const router = express.Router();
const {
    createOrder,
    getOrders,
    getOrderById,
    updateOrder,
    deleteOrder,
    getOrdersByEmail // ✅ import the new function
} = require('../controllers/orderController');

// ✅ Add this route ABOVE `/:id` to avoid route conflict
router.get('/email/:email', getOrdersByEmail);

router.post('/', createOrder);
router.get('/', getOrders);
router.get('/:id', getOrderById);
router.put('/:id', updateOrder);
router.delete('/:id', deleteOrder);

module.exports = router;
