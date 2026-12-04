const express = require('express');

const router = express.Router();

const {
    createOrder,
    getOrders,
    updateOrderStatus,
    deleteOrder,
    getRevenue,
    getOrdersPerUser
} = require('../controllers/orderController');

// Create Order
router.post('/', createOrder);

// Get All Orders
router.get('/', getOrders);

// Update Order Status
router.put('/:id/status', updateOrderStatus);

// Delete Order
router.delete('/:id', deleteOrder);

// Total Revenue
router.get('/revenue', getRevenue);

// Orders Per User
router.get('/orders-per-user', getOrdersPerUser);

module.exports = router;